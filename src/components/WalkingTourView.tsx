import React, { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  ExternalLink,
  Eye,
  EyeOff,
  Footprints,
  MapPin,
  Navigation2,
  Pause,
  Play,
} from 'lucide-react';
import { Language, LocalizedText, POI, POICategory } from '../types';
import { UI_TEXT } from '../data/i18n';
import { CATEGORY_COLORS } from '../data/suharekaData';

export interface WalkStop {
  id: string;
  poiId?: string;
  category?: POICategory;
  title: LocalizedText;
  subtitle: LocalizedText;
  lat: number;
  lng: number;
  heading: number;
  categoryColor: string;
}

const CATEGORY_EMOJI: Record<POICategory, string> = {
  komuna: '🏛️',
  policia: '🛡️',
  ambullanta: '🏥',
  shkolla: '🎓',
  kulture: '🕌',
  biznes: '⭐',
};

export const WALK_STOPS: WalkStop[] = [
  {
    id: 'walk-brigada-square',
    poiId: 'bulevardi-brigada-123',
    category: 'kulture',
    title: {
      sq: 'Sheshi & 275 Rruga Brigada 123',
      en: 'Central Square & 275 Brigada 123 St.',
      de: 'Zentralplatz & 275 Rruga Brigada 123',
    },
    subtitle: {
      sq: 'Shëtitorja kryesore, lokalet dhe jeta urbane e Suharekës',
      en: 'Main promenade, cafes & vibrant downtown street life',
      de: 'Hauptpromenade, Cafés und lebendiges Stadtleben',
    },
    lat: 42.3600228,
    lng: 20.8280473,
    heading: 231,
    categoryColor: '#8b5cf6',
  },
  {
    id: 'walk-komuna',
    poiId: 'komuna-suharekes',
    category: 'komuna',
    title: {
      sq: 'Komuna e Suharekës',
      en: 'Municipality of Suhareka',
      de: 'Gemeinde Suhareka (Rathaus)',
    },
    subtitle: {
      sq: 'Qendra administrative në Bulevardin Brigada 123',
      en: 'Civic & administrative heart on Brigada 123 Boulevard',
      de: 'Verwaltungszentrum am Boulevard Brigada 123',
    },
    lat: 42.3604696,
    lng: 20.8295554,
    heading: 140,
    categoryColor: '#3b82f6',
  },
  {
    id: 'walk-xhamia',
    poiId: 'xhamia-e-madhe',
    category: 'kulture',
    title: {
      sq: 'Xhamia e Bardhë (Qendër)',
      en: 'The Great White Mosque',
      de: 'Große Weiße Moschee',
    },
    subtitle: {
      sq: 'Arkitektura me kupola në zemër të qytetit',
      en: 'Iconic domed mosque in downtown Suhareka',
      de: 'Ikonische Moschee mit Kuppeln im Stadtzentrum',
    },
    lat: 42.3590078,
    lng: 20.8268304,
    heading: 315,
    categoryColor: '#8b5cf6',
  },
  {
    id: 'walk-policia',
    poiId: 'stacioni-policor',
    category: 'policia',
    title: {
      sq: 'Stacioni Policor & Brigada 123',
      en: 'Police Station & Brigada 123',
      de: 'Polizeistation & Brigada 123',
    },
    subtitle: {
      sq: 'Pjesa veriore e bulevardit modern me kafene',
      en: 'Northern stretch of the modern boulevard & cafes',
      de: 'Nördlicher Abschnitt des modernen Boulevards',
    },
    lat: 42.3621704,
    lng: 20.8320318,
    heading: 45,
    categoryColor: '#1d4ed8',
  },
  {
    id: 'walk-brigada-north',
    poiId: 'bulevardi-brigada-123',
    category: 'kulture',
    title: {
      sq: 'Bulevardi Brigada 123 (Pika Panoramike)',
      en: 'Brigada 123 Boulevard (North View)',
      de: 'Boulevard Brigada 123 (Nordansicht)',
    },
    subtitle: {
      sq: 'Pamje e plotë e bulevardit drejt qendrës së Suharekës',
      en: 'Full boulevard view looking toward downtown Suhareka',
      de: 'Freier Blick den Boulevard entlang Richtung Zentrum',
    },
    lat: 42.3632949,
    lng: 20.8329432,
    heading: 210,
    categoryColor: '#f59e0b',
  },
  {
    id: 'walk-kultura',
    poiId: 'shtepia-e-kultures',
    category: 'kulture',
    title: {
      sq: 'Shtëpia e Kulturës "Ukë Bytyçi"',
      en: '"Ukë Bytyçi" Cultural Center',
      de: 'Kulturhaus „Ukë Bytyçi“',
    },
    subtitle: {
      sq: 'Zona kulturore pranë Hotel Rozafa dhe Stadiumit',
      en: 'Cultural hub near Hotel Rozafa and City Stadium',
      de: 'Kulturzentrum nahe Hotel Rozafa und Stadtstadion',
    },
    lat: 42.3548254,
    lng: 20.8217788,
    heading: 120,
    categoryColor: '#8b5cf6',
  },
  {
    id: 'walk-palestra-mali',
    poiId: 'palestra-13-qershori',
    category: 'kulture',
    title: {
      sq: 'Drejt Palestrës "13 Qershori" & Shtigjeve',
      en: 'Toward "13 Qershori" Hall & Hill Trails',
      de: 'Richtung Sporthalle „13 Qershori“ & Hügel',
    },
    subtitle: {
      sq: 'Nga Rruga Brigada 123 drejt Palestrës "13 Qershori" dhe malit',
      en: 'From Brigada 123 toward "13 Qershori" Sports Hall & hill',
      de: 'Von der Brigada 123 Richtung Sporthalle & Hügel',
    },
    lat: 42.35552,
    lng: 20.82262,
    heading: 135,
    categoryColor: '#22c55e',
  },
  {
    id: 'walk-qkmf',
    poiId: 'qkmf-ambullanta',
    category: 'ambullanta',
    title: {
      sq: 'Drejt QKMF Therandë (Ambullanta)',
      en: 'Toward Main Health Center (QKMF)',
      de: 'Richtung Gesundheitszentrum (QKMF)',
    },
    subtitle: {
      sq: 'Kryqëzimi për Rrugën e Dëshmorëve (për të ecur deri te dera përdor "Ecje e Lirë 3D")',
      en: 'Main road junction to Rruga e Dëshmorëve (use 3D Free Walk to reach the entrance)',
      de: 'Abzweigung zur Rruga e Dëshmorëve (nutzen Sie 3D-Walk bis zum Eingang)',
    },
    lat: 42.35688,
    lng: 20.82415,
    heading: 165,
    categoryColor: '#ef4444',
  },
];

function haversineMeters(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371000;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function bearingDegrees(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const toDeg = (rad: number) => (rad * 180) / Math.PI;
  const dLon = toRad(lon2 - lon1);
  const y = Math.sin(dLon) * Math.cos(toRad(lat2));
  const x =
    Math.cos(toRad(lat1)) * Math.sin(toRad(lat2)) -
    Math.sin(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.cos(dLon);
  return (toDeg(Math.atan2(y, x)) + 360) % 360;
}

interface WalkingTourViewProps {
  lang: Language;
  pois: POI[];
  customSpot: WalkStop | null;
  onBackTo3D: (coords?: [number, number]) => void;
  onStartFreeWalk3D: (coords?: [number, number]) => void;
}

export const WalkingTourView: React.FC<WalkingTourViewProps> = ({
  lang,
  pois,
  customSpot,
  onBackTo3D,
  onStartFreeWalk3D,
}) => {
  const t = UI_TEXT[lang];
  const [stopIndex, setStopIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [activeCustom, setActiveCustom] = useState<WalkStop | null>(customSpot);
  const [showTooltips, setShowTooltips] = useState(true);
  const [hoveredPoiId, setHoveredPoiId] = useState<string | null>(null);

  useEffect(() => {
    setActiveCustom(customSpot);
    if (customSpot) {
      setIsAutoPlaying(false);
    }
  }, [customSpot]);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = window.setInterval(() => {
      setActiveCustom(null);
      setStopIndex((prev) => (prev + 1) % WALK_STOPS.length);
    }, 9000);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying]);

  const currentStop = activeCustom || WALK_STOPS[stopIndex];

  // Calculate nearest POIs with real distance & relative compass angle
  const nearbyPois = useMemo(() => {
    return pois
      .map((poi) => {
        const dist = haversineMeters(
          currentStop.lat,
          currentStop.lng,
          poi.coordinates[1],
          poi.coordinates[0]
        );
        const absBearing = bearingDegrees(
          currentStop.lat,
          currentStop.lng,
          poi.coordinates[1],
          poi.coordinates[0]
        );
        const relAngle = (absBearing - currentStop.heading + 540) % 360 - 180; // -180..180
        return { poi, dist, absBearing, relAngle };
      })
      .sort((a, b) => a.dist - b.dist)
      .slice(0, 7);
  }, [pois, currentStop]);

  const getRelativeDirLabel = (relAngle: number) => {
    if (relAngle >= -45 && relAngle <= 45) return t.dirAhead;
    if (relAngle > 45 && relAngle < 135) return t.dirRight;
    if (relAngle < -45 && relAngle > -135) return t.dirLeft;
    return t.dirBehind;
  };

  const walkToPoi = (poi: POI, targetBearing: number) => {
    setIsAutoPlaying(false);
    setHoveredPoiId(null);
    setActiveCustom({
      id: `poi-walk-${poi.id}`,
      poiId: poi.id,
      category: poi.category,
      title: poi.name,
      subtitle: poi.shortDesc,
      lat: poi.coordinates[1],
      lng: poi.coordinates[0],
      heading: Math.round(targetBearing),
      categoryColor: CATEGORY_COLORS[poi.category],
    });
  };

  const embedUrl = `https://maps.google.com/maps?q=&layer=c&cbll=${currentStop.lat},${currentStop.lng}&cbp=12,${currentStop.heading},0,0,0&output=svembed`;
  const externalUrl = `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${currentStop.lat},${currentStop.lng}&heading=${currentStop.heading}`;

  const goPrev = () => {
    setActiveCustom(null);
    setStopIndex((prev) => (prev - 1 + WALK_STOPS.length) % WALK_STOPS.length);
  };

  const goNext = () => {
    setActiveCustom(null);
    setStopIndex((prev) => (prev + 1) % WALK_STOPS.length);
  };

  return (
    <div className="walking-tour-overlay">
      {/* Live 360° Interactive Street View Iframe */}
      <iframe
        key={`${currentStop.lat}-${currentStop.lng}-${currentStop.heading}`}
        src={embedUrl}
        title={currentStop.title[lang]}
        className="streetview-iframe"
        allowFullScreen
        loading="eager"
        referrerPolicy="no-referrer-when-downgrade"
      />

      {/* Top-Left Current Stop Info Card */}
      <div className="walk-info-card glass-panel">
        <div className="walk-info-top">
          <span
            className="walk-badge"
            style={{ background: currentStop.categoryColor }}
          >
            <Footprints size={12} />
            {activeCustom
              ? t.walkMode
              : `${t.walkStop} ${stopIndex + 1} / ${WALK_STOPS.length}`}
          </span>
          <div className="walk-top-actions">
            <button
              type="button"
              className={`walk-ext-link ${showTooltips ? 'is-on' : ''}`}
              onClick={() => setShowTooltips((v) => !v)}
              title={t.toggleTooltips}
            >
              {showTooltips ? <Eye size={14} /> : <EyeOff size={14} />}
            </button>
            <a
              href={externalUrl}
              target="_blank"
              rel="noreferrer"
              className="walk-ext-link"
              title={t.openStreetView}
            >
              <ExternalLink size={14} />
            </a>
          </div>
        </div>
        <h2>{currentStop.title[lang]}</h2>
        <p>{currentStop.subtitle[lang]}</p>
        <div className="walk-hint-line">
          <MapPin size={12} />
          <span>{t.walkTourHint}</span>
        </div>
      </div>

      {/* RIGHT SIDE: NEARBY LANDMARKS RADAR WITH IDENTICAL 3D MAP TOOLTIPS */}
      {showTooltips && (
        <aside className="walk-nearby-radar glass-panel">
          <div className="walk-radar-header">
            <Navigation2 size={14} />
            <span>{t.nearbyLandmarks}</span>
          </div>

          <div className="walk-radar-list">
            {nearbyPois.map(({ poi, dist, absBearing, relAngle }) => {
              const color = CATEGORY_COLORS[poi.category];
              const isHovered = hoveredPoiId === poi.id;
              const isHere = dist < 35;
              const distLabel =
                dist < 1000
                  ? `${Math.round(dist)} m`
                  : `${(dist / 1000).toFixed(1)} km`;

              return (
                <div
                  key={poi.id}
                  className="walk-radar-item-wrap"
                  onMouseEnter={() => setHoveredPoiId(poi.id)}
                  onMouseLeave={() => setHoveredPoiId(null)}
                >
                  <button
                    type="button"
                    className={`walk-radar-item ${isHere ? 'is-here' : ''}`}
                    onClick={() => walkToPoi(poi, absBearing)}
                    title={t.clickToWalkHere}
                  >
                    <span
                      className="radar-emoji-badge"
                      style={{ background: color }}
                    >
                      {CATEGORY_EMOJI[poi.category]}
                    </span>
                    <div className="radar-item-info">
                      <span className="radar-item-name">{poi.name[lang]}</span>
                      <span className="radar-item-meta">
                        {t.categories[poi.category]} • {distLabel} •{' '}
                        {getRelativeDirLabel(relAngle)}
                      </span>
                    </div>
                    <span
                      className="radar-compass-arrow"
                      style={{
                        transform: `rotate(${Math.round(relAngle)}deg)`,
                        color,
                      }}
                    >
                      ↑
                    </span>
                  </button>

                  {/* Identical Hover Tooltip Card popping to the left */}
                  {isHovered && (
                    <div className="walk-radar-hover-tooltip">
                      <div className="tooltip-card">
                        <div className="tooltip-top">
                          <span
                            className="tooltip-badge"
                            style={{ background: color }}
                          >
                            {t.categories[poi.category]}
                          </span>
                          <span className="tooltip-dist-tag">{distLabel}</span>
                        </div>
                        <div className="tooltip-title">{poi.name[lang]}</div>
                        <div className="tooltip-desc">
                          {poi.shortDesc[lang]}
                        </div>
                        {poi.hours && (
                          <div className="tooltip-hours">
                            🕒 {poi.hours[lang]}
                          </div>
                        )}
                        <div className="tooltip-walk-cta">
                          🚶 {t.clickToWalkHere}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </aside>
      )}

      {/* Bottom Interactive Walking Tour Controls & Stop Selector */}
      <div className="walk-bottom-dock glass-panel">
        <div className="walk-controls-row">
          <button type="button" className="tour-nav-btn" onClick={goPrev}>
            <ChevronLeft size={16} />
            {t.prevChapter}
          </button>

          <button
            type="button"
            className={`walk-auto-btn ${isAutoPlaying ? 'is-playing' : ''}`}
            onClick={() => setIsAutoPlaying((v) => !v)}
          >
            {isAutoPlaying ? <Pause size={15} /> : <Play size={15} />}
            <span>{isAutoPlaying ? t.pauseWalk : t.autoWalk}</span>
          </button>

          <button type="button" className="tour-nav-btn" onClick={goNext}>
            {t.nextChapter}
            <ChevronRight size={16} />
          </button>

          <button
            type="button"
            className="btn-primary-glow walk-back-btn"
            onClick={() => onStartFreeWalk3D([currentStop.lng, currentStop.lat])}
          >
            <Footprints size={15} />
            <span>
              {lang === 'sq'
                ? 'Ecje e Lirë 3D (Kudo)'
                : lang === 'de'
                ? 'Freier 3D-Rundgang'
                : 'Free 3D Walk (Anywhere)'}
            </span>
          </button>

          <button
            type="button"
            className="btn-glass-secondary walk-back-btn"
            onClick={() => onBackTo3D([currentStop.lng, currentStop.lat])}
          >
            <Compass size={15} />
            <span>{t.backTo3D}</span>
          </button>
        </div>

        {/* Clickable Stops Strip */}
        <div className="walk-stops-strip">
          {WALK_STOPS.map((st, idx) => {
            const isSelected = !activeCustom && idx === stopIndex;
            return (
              <button
                key={st.id}
                type="button"
                className={`walk-stop-chip ${isSelected ? 'active' : ''}`}
                onClick={() => {
                  setActiveCustom(null);
                  setIsAutoPlaying(false);
                  setStopIndex(idx);
                }}
              >
                <span
                  className="walk-stop-dot"
                  style={{ background: st.categoryColor }}
                />
                <span>{st.title[lang]}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
