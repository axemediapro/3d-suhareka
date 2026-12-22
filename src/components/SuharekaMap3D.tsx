import React, { useEffect, useRef } from 'react';
import * as maplibregl from 'maplibre-gl';
import maplibreWorkerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';
import 'maplibre-gl/dist/maplibre-gl.css';

// Ensure MapLibre GL v6 Web Worker loads reliably in Vite dev & production builds
maplibregl.setWorkerUrl(maplibreWorkerUrl);
import { Language, MapStyleMode, MapTheme, POI, POICategory, WalkingTrail } from '../types';
import {
  CATEGORY_COLORS,
  SUHAREKA_BOUNDS,
  SUHAREKA_CENTER,
  SUHAREKA_CITY_POLYGON,
} from '../data/suharekaData';
import { UI_TEXT } from '../data/i18n';

interface CameraTarget {
  center: [number, number];
  zoom: number;
  pitch: number;
  bearing: number;
  duration?: number;
  nonce?: number;
}

interface SuharekaMap3DProps {
  lang: Language;
  pois: POI[];
  trails: WalkingTrail[];
  activeCategory: POICategory | 'all' | 'trails';
  selectedPoi: POI | null;
  selectedTrail: WalkingTrail | null;
  cameraTarget: CameraTarget | null;
  mapTheme: MapTheme;
  mapStyleMode: MapStyleMode;
  isFlyingOver: boolean;
  isAnimatingTrail: boolean;
  isFreeWalk3D: boolean;
  isPickingLocation: boolean;
  pickedCoords: [number, number] | null;
  onSelectPoi: (poi: POI) => void;
  onSelectTrail: (trail: WalkingTrail) => void;
  onPickLocation: (coords: [number, number]) => void;
  onUserInteract?: () => void;
}

const CATEGORY_EMOJI: Record<POICategory, string> = {
  komuna: '🏛️',
  policia: '🛡️',
  ambullanta: '🏥',
  shkolla: '🎓',
  kulture: '🕌',
  biznes: '⭐',
};

function createCirclePolygon(
  center: [number, number],
  radiusMeters: number,
  steps = 8
): [number, number][] {
  const [lng, lat] = center;
  const coords: [number, number][] = [];
  const earthRadius = 6378137;
  const dLat = (radiusMeters / earthRadius) * (180 / Math.PI);
  const dLng =
    (radiusMeters / (earthRadius * Math.cos((Math.PI * lat) / 180))) *
    (180 / Math.PI);

  for (let i = 0; i <= steps; i++) {
    const theta = (i / steps) * 2 * Math.PI;
    coords.push([lng + dLng * Math.cos(theta), lat + dLat * Math.sin(theta)]);
  }
  return coords;
}

function interpolateAlongPath(
  coords: [number, number][],
  t: number
): [number, number] {
  if (coords.length === 0) return SUHAREKA_CENTER;
  if (coords.length === 1) return coords[0];

  const segLengths: number[] = [];
  let total = 0;
  for (let i = 0; i < coords.length - 1; i++) {
    const dx = coords[i + 1][0] - coords[i][0];
    const dy = coords[i + 1][1] - coords[i][1];
    const len = Math.hypot(dx, dy);
    segLengths.push(len);
    total += len;
  }

  let targetDist = t * total;
  for (let i = 0; i < segLengths.length; i++) {
    if (targetDist <= segLengths[i] || i === segLengths.length - 1) {
      const ratio = segLengths[i] > 0 ? targetDist / segLengths[i] : 0;
      return [
        coords[i][0] + (coords[i + 1][0] - coords[i][0]) * ratio,
        coords[i][1] + (coords[i + 1][1] - coords[i][1]) * ratio,
      ];
    }
    targetDist -= segLengths[i];
  }
  return coords[coords.length - 1];
}

export const SuharekaMap3D: React.FC<SuharekaMap3DProps> = ({
  lang,
  pois,
  trails,
  activeCategory,
  selectedPoi,
  selectedTrail,
  cameraTarget,
  mapTheme,
  mapStyleMode,
  isFlyingOver,
  isAnimatingTrail,
  isFreeWalk3D,
  isPickingLocation,
  pickedCoords,
  onSelectPoi,
  onSelectTrail,
  onPickLocation,
  onUserInteract,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const styleLoadedRef = useRef(false);
  const markersRef = useRef<maplibregl.Marker[]>([]);
  const pickMarkerRef = useRef<maplibregl.Marker | null>(null);
  const walkerMarkerRef = useRef<maplibregl.Marker | null>(null);
  const hoverPopupRef = useRef<maplibregl.Popup | null>(null);
  const flyoverRafRef = useRef<number | null>(null);
  const trailRafRef = useRef<number | null>(null);

  // Keep latest callbacks in refs to avoid recreating map listeners
  const isPickingRef = useRef(isPickingLocation);
  isPickingRef.current = isPickingLocation;
  const onPickRef = useRef(onPickLocation);
  onPickRef.current = onPickLocation;
  const onInteractRef = useRef(onUserInteract);
  onInteractRef.current = onUserInteract;

  // Keep latest style/theme in refs for initial style.load
  const mapThemeRef = useRef(mapTheme);
  mapThemeRef.current = mapTheme;
  const mapStyleModeRef = useRef(mapStyleMode);
  mapStyleModeRef.current = mapStyleMode;

  // Apply 3D buildings, Satellite 3D Hybrid imagery, sky, city boundary, landmark prisms & walking trails
  const setupCustomLayers = (
    map: maplibregl.Map,
    theme: MapTheme,
    styleMode: MapStyleMode
  ) => {
    const layers = map.getStyle().layers || [];
    const labelLayerId = layers.find(
      (l: maplibregl.LayerSpecification) =>
        l.type === 'symbol' && l.layout && 'text-field' in l.layout
    )?.id;

    // Add real high-resolution Satellite imagery (Esri World Imagery) source once
    // maxzoom: 17 ensures MapLibre smoothly overzooms crisp imagery at z18-19 instead of fetching Esri's "Map data not yet available" tiles
    if (!map.getSource('esri-satellite')) {
      map.addSource('esri-satellite', {
        type: 'raster',
        tiles: [
          'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        ],
        tileSize: 256,
        maxzoom: 17,
        attribution: '© Esri, Maxar, Earthstar Geographics',
      });
    }

    // Insert satellite layer right below labels (above vector ground)
    if (!map.getLayer('esri-satellite-layer')) {
      map.addLayer(
        {
          id: 'esri-satellite-layer',
          type: 'raster',
          source: 'esri-satellite',
          paint: {
            'raster-opacity': styleMode === 'satellite' ? 1 : 0,
            'raster-fade-duration': 250,
          },
        },
        labelLayerId
      );
    } else {
      map.setPaintProperty(
        'esri-satellite-layer',
        'raster-opacity',
        styleMode === 'satellite' ? 1 : 0
      );
    }

    // Remove existing default 3D building layer if present so we can style our own cleanly
    for (const l of layers) {
      if (l.id === 'building-3d' || l.id === 'suhareka-3d-buildings') {
        if (map.getLayer(l.id)) map.removeLayer(l.id);
      }
    }

    // Find vector source name (OpenFreeMap liberty uses 'openmaptiles')
    const sources = map.getStyle().sources || {};
    const vectorSourceId =
      Object.keys(sources).find((k) => sources[k].type === 'vector') ||
      'openmaptiles';

    // Theme-specific 3D building & sky colors
    const buildingPalette =
      theme === 'night'
        ? {
            base: '#1e293b',
            mid: '#334155',
            tall: '#475569',
            opacity: styleMode === 'satellite' ? 0.52 : 0.92,
            sky: '#0b1120',
            horizon: '#1e1b4b',
          }
        : theme === 'sunset'
        ? {
            base: '#f6dec6',
            mid: '#eab88f',
            tall: '#d9936a',
            opacity: styleMode === 'satellite' ? 0.44 : 0.94,
            sky: '#312e81',
            horizon: '#fb923c',
          }
        : {
            base: '#eef2f6',
            mid: '#dbe4f0',
            tall: '#bdd0e8',
            opacity: styleMode === 'satellite' ? 0.42 : 0.94,
            sky: '#38bdf8',
            horizon: '#e0f2fe',
          };

    // Set atmospheric 3D sky (subtle horizon haze without washing out city buildings)
    try {
      map.setSky({
        'sky-color': buildingPalette.sky,
        'sky-horizon-blend': 0.5,
        'horizon-color': buildingPalette.horizon,
        'horizon-fog-blend': 0.35,
        'fog-color': buildingPalette.horizon,
        'fog-ground-blend': 0.88,
      });
    } catch {
      // Fallback if setSky is not supported in older WebGL contexts
    }

    // Add rich 3D extruded buildings for all of Suhareka (semi-translucent glass-3D over Satellite roofs!)
    if (sources[vectorSourceId]) {
      map.addLayer(
        {
          id: 'suhareka-3d-buildings',
          source: vectorSourceId,
          'source-layer': 'building',
          type: 'fill-extrusion',
          minzoom: 13.5,
          paint: {
            'fill-extrusion-color': [
              'interpolate',
              ['linear'],
              ['coalesce', ['get', 'render_height'], ['get', 'height'], 11],
              0,
              buildingPalette.base,
              15,
              buildingPalette.mid,
              32,
              buildingPalette.tall,
            ],
            'fill-extrusion-height': [
              'interpolate',
              ['linear'],
              ['zoom'],
              13.5,
              0,
              14.5,
              [
                'max',
                10,
                ['coalesce', ['get', 'render_height'], ['get', 'height'], 12],
              ],
            ],
            'fill-extrusion-base': [
              'coalesce',
              ['get', 'render_min_height'],
              0,
            ],
            'fill-extrusion-opacity': buildingPalette.opacity,
          },
        },
        labelLayerId
      );
    }

    // City boundary outline (strictly Suhareka urban area)
    if (!map.getSource('suhareka-boundary')) {
      map.addSource('suhareka-boundary', {
        type: 'geojson',
        data: {
          type: 'Feature',
          properties: {},
          geometry: {
            type: 'Polygon',
            coordinates: [SUHAREKA_CITY_POLYGON],
          },
        },
      });
      map.addLayer({
        id: 'suhareka-boundary-glow',
        type: 'line',
        source: 'suhareka-boundary',
        paint: {
          'line-color': '#38bdf8',
          'line-width': 6,
          'line-opacity': 0.18,
          'line-blur': 4,
        },
      });
      map.addLayer({
        id: 'suhareka-boundary-line',
        type: 'line',
        source: 'suhareka-boundary',
        paint: {
          'line-color': '#38bdf8',
          'line-width': 2,
          'line-dasharray': [4, 3],
          'line-opacity': 0.65,
        },
      });
    }

    // 3D Highlight Prisms for POIs
    if (!map.getSource('poi-prisms')) {
      map.addSource('poi-prisms', {
        type: 'geojson',
        data: { type: 'FeatureCollection', features: [] },
      });
      map.addLayer(
        {
          id: 'poi-prisms-layer',
          type: 'fill-extrusion',
          source: 'poi-prisms',
          paint: {
            'fill-extrusion-color': ['get', 'color'],
            'fill-extrusion-height': ['get', 'height'],
            'fill-extrusion-base': 0,
            'fill-extrusion-opacity': 0.72,
          },
        },
        labelLayerId
      );
    }

    // Walking Trails GeoJSON layers
    if (!map.getSource('walking-trails')) {
      map.addSource('walking-trails', {
        type: 'geojson',
        data: { type: 'FeatureCollection', features: [] },
      });

      map.addLayer({
        id: 'walking-trails-glow',
        type: 'line',
        source: 'walking-trails',
        layout: {
          'line-cap': 'round',
          'line-join': 'round',
        },
        paint: {
          'line-color': ['get', 'color'],
          'line-width': ['case', ['get', 'isSelected'], 14, 9],
          'line-opacity': ['case', ['get', 'isSelected'], 0.45, 0.22],
          'line-blur': 6,
        },
      });

      map.addLayer({
        id: 'walking-trails-line',
        type: 'line',
        source: 'walking-trails',
        layout: {
          'line-cap': 'round',
          'line-join': 'round',
        },
        paint: {
          'line-color': ['get', 'color'],
          'line-width': ['case', ['get', 'isSelected'], 5.5, 3.5],
          'line-opacity': ['case', ['get', 'isSelected'], 1, 0.75],
          'line-dasharray': [2, 1.4],
        },
      });

      map.on('click', 'walking-trails-line', (e: maplibregl.MapLayerMouseEvent) => {
        if (isPickingRef.current) return;
        const feature = e.features?.[0];
        const trailId = feature?.properties?.id;
        if (trailId) {
          const found = trails.find((t) => t.id === trailId);
          if (found) onSelectTrail(found);
        }
      });

      map.on('mouseenter', 'walking-trails-line', () => {
        if (!isPickingRef.current) {
          map.getCanvas().style.cursor = 'pointer';
        }
      });
      map.on('mouseleave', 'walking-trails-line', () => {
        if (!isPickingRef.current) {
          map.getCanvas().style.cursor = '';
        }
      });
    }
  };

  // Initialize MapLibre GL once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: 'https://tiles.openfreemap.org/styles/liberty',
      center: SUHAREKA_CENTER,
      zoom: 15.2,
      pitch: 60,
      bearing: -25,
      minZoom: 14.1,
      maxZoom: 19.2,
      maxPitch: 75,
      maxBounds: SUHAREKA_BOUNDS,
      canvasContextAttributes: { antialias: true },
    });

    map.addControl(
      new maplibregl.NavigationControl({
        visualizePitch: true,
        showCompass: true,
        showZoom: true,
      }),
      'bottom-right'
    );

    hoverPopupRef.current = new maplibregl.Popup({
      closeButton: false,
      closeOnClick: false,
      offset: 28,
      className: 'suhareka-hover-popup',
    });

    map.on('style.load', () => {
      styleLoadedRef.current = true;
      setupCustomLayers(map, mapThemeRef.current, mapStyleModeRef.current);
    });

    map.on('click', (e: maplibregl.MapMouseEvent) => {
      if (isPickingRef.current) {
        onPickRef.current([e.lngLat.lng, e.lngLat.lat]);
      }
    });

    map.on('dragstart', () => {
      onInteractRef.current?.();
    });

    mapRef.current = map;

    return () => {
      if (flyoverRafRef.current) cancelAnimationFrame(flyoverRafRef.current);
      if (trailRafRef.current) cancelAnimationFrame(trailRafRef.current);
      map.remove();
      mapRef.current = null;
      styleLoadedRef.current = false;
    };
  }, []);

  // Update lighting/theme colors & Satellite/Vector mode on 3D buildings & sky
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !styleLoadedRef.current) return;
    setupCustomLayers(map, mapTheme, mapStyleMode);
  }, [mapTheme, mapStyleMode]);

  // Update 3D Prism footprints & Walking Trails GeoJSON whenever data/selection changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const syncGeoJson = () => {
      if (!styleLoadedRef.current) return;

      const visiblePois =
        activeCategory === 'all'
          ? pois
          : activeCategory === 'trails'
          ? pois
          : pois.filter((p) => p.category === activeCategory);

      const prismSource = map.getSource('poi-prisms') as
        | maplibregl.GeoJSONSource
        | undefined;
      if (prismSource) {
        prismSource.setData({
          type: 'FeatureCollection',
          features: visiblePois.map((poi) => {
            const isSel = selectedPoi?.id === poi.id;
            return {
              type: 'Feature',
              properties: {
                id: poi.id,
                color: CATEGORY_COLORS[poi.category],
                height: (poi.height || 24) * (isSel ? 1.35 : 0.9),
              },
              geometry: {
                type: 'Polygon',
                coordinates: [
                  createCirclePolygon(poi.coordinates, isSel ? 22 : 14, 8),
                ],
              },
            };
          }),
        });
      }

      const trailSource = map.getSource('walking-trails') as
        | maplibregl.GeoJSONSource
        | undefined;
      if (trailSource) {
        const showTrails =
          activeCategory === 'all' ||
          activeCategory === 'trails' ||
          Boolean(selectedTrail);

        trailSource.setData({
          type: 'FeatureCollection',
          features: showTrails
            ? trails.map((trail) => ({
                type: 'Feature',
                properties: {
                  id: trail.id,
                  color: trail.color,
                  isSelected: selectedTrail?.id === trail.id,
                },
                geometry: {
                  type: 'LineString',
                  coordinates: trail.coordinates,
                },
              }))
            : [],
        });
      }
    };

    if (styleLoadedRef.current) {
      syncGeoJson();
    } else {
      map.once('style.load', syncGeoJson);
    }
  }, [pois, trails, activeCategory, selectedPoi, selectedTrail]);

  // Render interactive 3D HTML Markers with hover Tooltips
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    // Clear old markers
    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    const visiblePois =
      activeCategory === 'all' || activeCategory === 'trails'
        ? pois
        : pois.filter((p) => p.category === activeCategory);

    const t = UI_TEXT[lang];

    visiblePois.forEach((poi) => {
      const isSelected = selectedPoi?.id === poi.id;
      const color = CATEGORY_COLORS[poi.category];

      const el = document.createElement('div');
      el.className = `poi-marker-3d ${isSelected ? 'is-selected' : ''} ${
        poi.isUserRegistered ? 'is-custom' : ''
      }`;
      el.style.setProperty('--pin-color', color);
      el.setAttribute('role', 'button');
      el.setAttribute('tabindex', '0');
      el.setAttribute('aria-label', poi.name[lang]);

      el.innerHTML = `
        <div class="poi-marker-inner">
          <span class="poi-marker-label">${poi.name[lang]}</span>
          <div class="poi-marker-pin">
            <span class="poi-marker-pulse"></span>
            <span class="poi-marker-head">
              <span class="poi-marker-emoji">${CATEGORY_EMOJI[poi.category]}</span>
            </span>
            <span class="poi-marker-stem"></span>
            <span class="poi-marker-ground-dot"></span>
          </div>
        </div>
      `;

      el.addEventListener('mouseenter', () => {
        if (!hoverPopupRef.current || isPickingRef.current) return;
        const catLabel = t.categories[poi.category];
        const hoursHtml = poi.hours
          ? `<div class="tooltip-hours">🕒 ${poi.hours[lang]}</div>`
          : '';
        const customBadge = poi.isUserRegistered
          ? `<span class="tooltip-registered-badge">★ ${t.registeredBadge}</span>`
          : '';

        hoverPopupRef.current
          .setLngLat(poi.coordinates)
          .setHTML(
            `
            <div class="tooltip-card">
              <div class="tooltip-top">
                <span class="tooltip-badge" style="background:${color}">${catLabel}</span>
                ${customBadge}
              </div>
              <div class="tooltip-title">${poi.name[lang]}</div>
              <div class="tooltip-desc">${poi.shortDesc[lang]}</div>
              ${hoursHtml}
            </div>
          `
          )
          .addTo(map);
      });

      el.addEventListener('mouseleave', () => {
        hoverPopupRef.current?.remove();
      });

      el.addEventListener('click', (e) => {
        e.stopPropagation();
        if (isPickingRef.current) return;
        hoverPopupRef.current?.remove();
        onSelectPoi(poi);
      });

      const marker = new maplibregl.Marker({
        element: el,
        anchor: 'bottom',
        subpixelPositioning: true,
      })
        .setLngLat(poi.coordinates)
        .addTo(map);

      markersRef.current.push(marker);
    });
  }, [pois, activeCategory, selectedPoi, lang, onSelectPoi]);

  // Smooth Camera Flying whenever cameraTarget changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !cameraTarget) return;

    map.flyTo({
      center: cameraTarget.center,
      zoom: cameraTarget.zoom,
      pitch: cameraTarget.pitch,
      bearing: cameraTarget.bearing,
      duration: cameraTarget.duration ?? 1800,
      essential: true,
      curve: 1.42,
    });
  }, [cameraTarget]);

  // 360° Smooth Drone Flyover / Orbit Animation
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (flyoverRafRef.current) {
      cancelAnimationFrame(flyoverRafRef.current);
      flyoverRafRef.current = null;
    }

    if (!isFlyingOver) return;

    let lastTime = performance.now();
    const animate = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      if (mapRef.current) {
        const currentBearing = mapRef.current.getBearing();
        mapRef.current.setBearing(currentBearing + dt * 11);
      }
      flyoverRafRef.current = requestAnimationFrame(animate);
    };

    flyoverRafRef.current = requestAnimationFrame(animate);

    return () => {
      if (flyoverRafRef.current) cancelAnimationFrame(flyoverRafRef.current);
    };
  }, [isFlyingOver]);

  // Animated First-Person 3D Street-Level Walk along the selected Walking Trail
  // Camera smoothly follows the walker at street-level pitch so every 3D pin & tooltip dynamically tracks its real building!
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (trailRafRef.current) {
      cancelAnimationFrame(trailRafRef.current);
      trailRafRef.current = null;
    }
    if (walkerMarkerRef.current) {
      walkerMarkerRef.current.remove();
      walkerMarkerRef.current = null;
    }

    if (!isAnimatingTrail || !selectedTrail) return;

    const el = document.createElement('div');
    el.className = 'trail-walker-marker';
    el.style.setProperty('--trail-color', selectedTrail.color);
    el.innerHTML = `<div class="trail-walker-dot">🚶</div>`;

    const walker = new maplibregl.Marker({ element: el })
      .setLngLat(selectedTrail.coordinates[0])
      .addTo(map);
    walkerMarkerRef.current = walker;

    const startTime = performance.now();
    const durationMs = 24000;
    let smoothBearing = map.getBearing();

    const step = (now: number) => {
      const progress = ((now - startTime) % durationMs) / durationMs;
      const nextProgress = (progress + 0.015) % 1;
      const pos = interpolateAlongPath(selectedTrail.coordinates, progress);
      const ahead = interpolateAlongPath(
        selectedTrail.coordinates,
        nextProgress
      );
      walker.setLngLat(pos);

      // Compute forward walking heading & gently steer the 3D camera at street level
      const dx = ahead[0] - pos[0];
      const dy = ahead[1] - pos[1];
      if (Math.hypot(dx, dy) > 1e-6 && mapRef.current) {
        const targetBearing = (Math.atan2(dx, dy) * 180) / Math.PI;
        let diff = ((targetBearing - smoothBearing + 540) % 360) - 180;
        smoothBearing += diff * 0.04;
        mapRef.current.jumpTo({
          center: pos,
          zoom: 17.6,
          pitch: 70,
          bearing: smoothBearing,
        });
      }

      trailRafRef.current = requestAnimationFrame(step);
    };

    trailRafRef.current = requestAnimationFrame(step);

    return () => {
      if (trailRafRef.current) cancelAnimationFrame(trailRafRef.current);
      walker.remove();
    };
  }, [isAnimatingTrail, selectedTrail]);

  // Free-Roam 3D Walking (WASD / Arrow keys + custom window walk events)
  useEffect(() => {
    if (!isFreeWalk3D) return;
    const keys = new Set<string>();
    let rafId: number | null = null;
    let lastTime = performance.now();

    const moveCamera = (forward: number, turnDeg: number) => {
      const map = mapRef.current;
      if (!map) return;

      const bearing = map.getBearing() + turnDeg;
      const center = map.getCenter();
      let newLng = center.lng;
      let newLat = center.lat;

      if (forward !== 0) {
        const rad = (bearing * Math.PI) / 180;
        // ~0.00018 deg per step (~18 meters/sec scaled by dt)
        const dLat = Math.cos(rad) * forward;
        const dLng =
          (Math.sin(rad) * forward) /
          Math.cos((center.lat * Math.PI) / 180);
        newLat = Math.max(
          SUHAREKA_BOUNDS[0][1] + 0.001,
          Math.min(SUHAREKA_BOUNDS[1][1] - 0.001, center.lat + dLat)
        );
        newLng = Math.max(
          SUHAREKA_BOUNDS[0][0] + 0.001,
          Math.min(SUHAREKA_BOUNDS[1][0] - 0.001, center.lng + dLng)
        );
      }

      map.jumpTo({
        center: [newLng, newLat],
        bearing,
        pitch: Math.max(66, map.getPitch()),
        zoom: Math.max(17.6, map.getZoom()),
      });
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }
      const k = e.key.toLowerCase();
      if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
        e.preventDefault();
        keys.add(k);
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      keys.delete(e.key.toLowerCase());
    };

    const onCustomWalk = (e: Event) => {
      const detail = (e as CustomEvent<{ forward: number; turn: number }>).detail;
      if (detail) {
        moveCamera(detail.forward, detail.turn);
      }
    };

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      let forward = 0;
      let turn = 0;
      if (keys.has('w') || keys.has('arrowup')) forward += 0.00045 * dt;
      if (keys.has('s') || keys.has('arrowdown')) forward -= 0.00035 * dt;
      if (keys.has('a') || keys.has('arrowleft')) turn -= 75 * dt;
      if (keys.has('d') || keys.has('arrowright')) turn += 75 * dt;
      if (forward !== 0 || turn !== 0) {
        moveCamera(forward, turn);
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('suhareka-walk-step', onCustomWalk);
    rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('suhareka-walk-step', onCustomWalk);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isFreeWalk3D]);

  // Business Location Picker cursor & preview marker
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    map.getCanvas().style.cursor = isPickingLocation ? 'crosshair' : '';

    if (pickMarkerRef.current) {
      pickMarkerRef.current.remove();
      pickMarkerRef.current = null;
    }

    if (pickedCoords && isPickingLocation) {
      const el = document.createElement('div');
      el.className = 'pick-preview-marker';
      el.innerHTML = '📍';
      pickMarkerRef.current = new maplibregl.Marker({
        element: el,
        anchor: 'bottom',
      })
        .setLngLat(pickedCoords)
        .addTo(map);
    }
  }, [isPickingLocation, pickedCoords]);

  return (
    <div
      className={`map-3d-wrapper theme-${mapTheme} ${
        isPickingLocation ? 'picking-mode' : ''
      }`}
    >
      <div ref={containerRef} className="map-3d-canvas" />
      <div className="map-vignette" />
    </div>
  );
};
