import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Building2,
  Compass,
  Footprints,
  Home,
  Layers,
  MapPin,
  Moon,
  Orbit,
  PlusCircle,
  RotateCcw,
  Satellite,
  Search,
  Sun,
  Sunset,
  X,
} from 'lucide-react';
import {
  Language,
  MapStyleMode,
  MapTheme,
  POI,
  POICategory,
  ViewMode,
  WalkingTrail,
} from './types';
import { UI_TEXT } from './data/i18n';
import {
  CATEGORY_COLORS,
  INITIAL_POIS,
  SUHAREKA_CENTER,
  WALKING_TRAILS,
} from './data/suharekaData';
import { SuharekaMap3D } from './components/SuharekaMap3D';
import { LandingHero } from './components/LandingHero';
import { DetailDrawer } from './components/DetailDrawer';
import { BusinessModal } from './components/BusinessModal';
import { WalkingTourView, WalkStop } from './components/WalkingTourView';

const STORAGE_KEY = 'suhareka_3d_custom_businesses_v1';

interface CameraTarget {
  center: [number, number];
  zoom: number;
  pitch: number;
  bearing: number;
  duration?: number;
  nonce?: number;
}

const CATEGORIES: POICategory[] = [
  'komuna',
  'policia',
  'ambullanta',
  'shkolla',
  'kulture',
  'biznes',
];

export default function App() {
  const [lang, setLang] = useState<Language>('sq');
  const [viewMode, setViewMode] = useState<ViewMode>('home');
  const [mapTheme, setMapTheme] = useState<MapTheme>('day');
  const [mapStyleMode, setMapStyleMode] = useState<MapStyleMode>('satellite');
  const [activeCategory, setActiveCategory] = useState<
    POICategory | 'all' | 'trails'
  >('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Custom user-registered businesses persisted in localStorage
  const [customBusinesses, setCustomBusinesses] = useState<POI[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved) as POI[];
    } catch {
      // ignore storage errors
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(customBusinesses));
    } catch {
      // ignore storage errors
    }
  }, [customBusinesses]);

  const allPois = useMemo(
    () => [...INITIAL_POIS, ...customBusinesses],
    [customBusinesses]
  );

  const [selectedPoi, setSelectedPoi] = useState<POI | null>(null);
  const [selectedTrail, setSelectedTrail] = useState<WalkingTrail | null>(null);
  const [cameraTarget, setCameraTarget] = useState<CameraTarget | null>(null);
  const [isFlyingOver, setIsFlyingOver] = useState(true);
  const [isAnimatingTrail, setIsAnimatingTrail] = useState(false);
  const [isFreeWalk3D, setIsFreeWalk3D] = useState(false);
  const [customWalkSpot, setCustomWalkSpot] = useState<WalkStop | null>(null);

  // Business Registration Modal & Map Location Picking
  const [isBusinessModalOpen, setIsBusinessModalOpen] = useState(false);
  const [isPickingLocation, setIsPickingLocation] = useState(false);
  const [pickedCoords, setPickedCoords] = useState<[number, number] | null>(
    null
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const t = UI_TEXT[lang];

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3600);
  }, []);

  // Fly camera to a POI
  const handleSelectPoi = useCallback((poi: POI) => {
    setIsFlyingOver(false);
    setIsAnimatingTrail(false);
    setSelectedTrail(null);
    setSelectedPoi(poi);
    setCameraTarget({
      center: poi.coordinates,
      zoom: poi.camera?.zoom ?? 17.6,
      pitch: poi.camera?.pitch ?? 65,
      bearing: poi.camera?.bearing ?? -25,
      duration: 1650,
      nonce: Date.now(),
    });
  }, []);

  // Fly camera to a Walking Trail
  const handleSelectTrail = useCallback((trail: WalkingTrail) => {
    setIsFlyingOver(false);
    setSelectedPoi(null);
    setSelectedTrail(trail);
    setIsAnimatingTrail(true);
    setCameraTarget({
      ...trail.camera,
      duration: 1650,
      nonce: Date.now(),
    });
  }, []);

  // Enter 3D Explore Map from Landing Hero (optionally flying straight to a category or trail)
  const handleEnterExplore = useCallback(
    (category: POICategory | 'all' | 'trails' = 'all') => {
      setIsFlyingOver(false);
      setIsFreeWalk3D(false);
      setViewMode('explore');
      setActiveCategory(category);

      if (category === 'trails') {
        const mainTrail = WALKING_TRAILS[0];
        if (mainTrail) {
          setSelectedPoi(null);
          setSelectedTrail(mainTrail);
          setIsAnimatingTrail(false);
          setCameraTarget({
            ...mainTrail.camera,
            duration: 1600,
            nonce: Date.now(),
          });
        }
      } else if (category !== 'all') {
        const firstMatch = allPois.find((p) => p.category === category);
        if (firstMatch) {
          handleSelectPoi(firstMatch);
        }
      } else {
        setSelectedPoi(null);
        setSelectedTrail(null);
        setCameraTarget({
          center: SUHAREKA_CENTER,
          zoom: 15.6,
          pitch: 62,
          bearing: -25,
          duration: 1400,
          nonce: Date.now(),
        });
      }
    },
    [allPois, handleSelectPoi]
  );

  // Reset camera to Suhareka aerial 3D overview
  const handleResetView = useCallback(() => {
    setIsFlyingOver(false);
    setIsAnimatingTrail(false);
    setSelectedPoi(null);
    setSelectedTrail(null);
    setActiveCategory('all');
    setCameraTarget({
      center: SUHAREKA_CENTER,
      zoom: 15.2,
      pitch: 60,
      bearing: -25,
      duration: 1500,
      nonce: Date.now(),
    });
  }, []);

  const handleStartFreeWalkAt = useCallback(
    (coords: [number, number], bearing = -25) => {
      setIsFlyingOver(false);
      setIsAnimatingTrail(false);
      setViewMode('explore');
      setActiveCategory('all');
      setIsFreeWalk3D(true);
      setCameraTarget({
        center: coords,
        zoom: 18.0,
        pitch: 72,
        bearing,
        duration: 1300,
        nonce: Date.now(),
      });
    },
    []
  );

  const triggerWalkStep = useCallback((forward: number, turn: number) => {
    window.dispatchEvent(
      new CustomEvent('suhareka-walk-step', { detail: { forward, turn } })
    );
  }, []);

  const handleOpenPoiInWalkTour = useCallback((poi: POI) => {
    setIsFlyingOver(false);
    setCustomWalkSpot({
      id: poi.id,
      title: poi.name,
      subtitle: poi.shortDesc,
      lat: poi.coordinates[1],
      lng: poi.coordinates[0],
      heading: poi.camera?.bearing ?? 210,
      categoryColor: CATEGORY_COLORS[poi.category],
    });
    setViewMode('walk');
  }, []);
  // Register a new business and immediately fly to it in 3D
  const handleRegisterBusiness = useCallback(
    (newBiz: POI) => {
      setCustomBusinesses((prev) => [newBiz, ...prev]);
      setActiveCategory('all');
      setPickedCoords(null);
      setIsPickingLocation(false);
      handleSelectPoi(newBiz);
      showToast(t.businessAddedToast);
    },
    [handleSelectPoi, showToast, t.businessAddedToast]
  );

  const handleDeleteBusiness = useCallback((id: string) => {
    setCustomBusinesses((prev) => prev.filter((b) => b.id !== id));
    setSelectedPoi((curr) => (curr?.id === id ? null : curr));
  }, []);

  // Location Picker Flow
  const handleStartPickingLocation = useCallback(() => {
    setIsBusinessModalOpen(false);
    setIsPickingLocation(true);
    setViewMode('explore');
  }, []);

  const handleMapPick = useCallback((coords: [number, number]) => {
    setPickedCoords(coords);
    setIsPickingLocation(false);
    setIsBusinessModalOpen(true);
  }, []);

  // Filtered POIs for Explore sidebar
  const filteredExplorePois = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allPois.filter((poi) => {
      if (
        activeCategory !== 'all' &&
        activeCategory !== 'trails' &&
        poi.category !== activeCategory
      ) {
        return false;
      }
      if (!q) return true;
      return (
        poi.name[lang].toLowerCase().includes(q) ||
        poi.shortDesc[lang].toLowerCase().includes(q) ||
        poi.address.toLowerCase().includes(q)
      );
    });
  }, [allPois, activeCategory, searchQuery, lang]);

  return (
    <div className="app-shell">
      {/* FULL-SCREEN INTERACTIVE 3D MAP OF SUHAREKA */}
      <SuharekaMap3D
        lang={lang}
        pois={allPois}
        trails={WALKING_TRAILS}
        activeCategory={activeCategory}
        selectedPoi={selectedPoi}
        selectedTrail={selectedTrail}
        cameraTarget={cameraTarget}
        mapTheme={mapTheme}
        mapStyleMode={mapStyleMode}
        isFlyingOver={isFlyingOver}
        isAnimatingTrail={isAnimatingTrail}
        isFreeWalk3D={isFreeWalk3D && viewMode !== 'walk'}
        isPickingLocation={isPickingLocation}
        pickedCoords={pickedCoords}
        onSelectPoi={handleSelectPoi}
        onSelectTrail={handleSelectTrail}
        onPickLocation={handleMapPick}
        onUserInteract={() => {
          setIsFlyingOver(false);
          setIsAnimatingTrail(false);
        }}
      />

      {/* TOP GLASSMORPHIC NAVIGATION BAR */}
      <header className="top-navbar glass-panel">
        <div className="brand-block" onClick={handleResetView}>
          <div className="brand-logo-3d">3D</div>
          <div className="brand-text">
            <h1>{t.brandTitle}</h1>
            <span>{t.brandSubtitle}</span>
          </div>
        </div>

        {/* Mode Switcher: Home Hero, Interactive 3D Map, 360° Walk */}
        <div className="mode-switcher">
          <button
            type="button"
            className={`mode-btn ${viewMode === 'home' ? 'active' : ''}`}
            onClick={() => {
              setViewMode('home');
              setIsPickingLocation(false);
              setIsFreeWalk3D(false);
              setIsAnimatingTrail(false);
              setSelectedPoi(null);
              setSelectedTrail(null);
              setActiveCategory('all');
              setIsFlyingOver(true);
            }}
          >
            <Home size={15} />
            <span>{t.homeMode}</span>
          </button>
          <button
            type="button"
            className={`mode-btn ${viewMode === 'explore' ? 'active' : ''}`}
            onClick={() => handleEnterExplore('all')}
          >
            <Compass size={15} />
            <span>{t.exploreMode}</span>
          </button>
          <button
            type="button"
            className={`mode-btn ${viewMode === 'walk' ? 'active' : ''}`}
            onClick={() => {
              setCustomWalkSpot(null);
              setViewMode('walk');
              setIsPickingLocation(false);
              setIsFlyingOver(false);
              setIsFreeWalk3D(false);
            }}
          >
            <Footprints size={15} />
            <span>{t.walkMode}</span>
          </button>
        </div>

        {/* Right Controls: Language, Lighting Theme, Register Business */}
        <div className="navbar-right">
          {/* Satellite 3D vs Vector 3D Toggle */}
          <button
            type="button"
            className={`mode-btn satellite-toggle-btn ${
              mapStyleMode === 'satellite' ? 'active' : ''
            }`}
            onClick={() =>
              setMapStyleMode((m) => (m === 'satellite' ? 'vector' : 'satellite'))
            }
            title={
              mapStyleMode === 'satellite' ? t.satelliteView : t.vectorView
            }
          >
            {mapStyleMode === 'satellite' ? (
              <Satellite size={15} />
            ) : (
              <Layers size={15} />
            )}
            <span>
              {mapStyleMode === 'satellite' ? t.satelliteView : t.vectorView}
            </span>
          </button>

          {/* Language Switcher SQ / EN / DE */}
          <div className="lang-switcher" role="group" aria-label="Language">
            {(['sq', 'en', 'de'] as Language[]).map((code) => (
              <button
                key={code}
                type="button"
                className={`lang-btn ${lang === code ? 'active' : ''}`}
                onClick={() => setLang(code)}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>

          {/* 3D Lighting Theme Switcher */}
          <div className="theme-switcher" role="group" aria-label="Lighting">
            <button
              type="button"
              className={`icon-pill-btn ${mapTheme === 'day' ? 'active' : ''}`}
              onClick={() => setMapTheme('day')}
              title={t.themeDay}
            >
              <Sun size={15} />
            </button>
            <button
              type="button"
              className={`icon-pill-btn ${
                mapTheme === 'sunset' ? 'active' : ''
              }`}
              onClick={() => setMapTheme('sunset')}
              title={t.themeSunset}
            >
              <Sunset size={15} />
            </button>
            <button
              type="button"
              className={`icon-pill-btn ${
                mapTheme === 'night' ? 'active' : ''
              }`}
              onClick={() => setMapTheme('night')}
              title={t.themeNight}
            >
              <Moon size={15} />
            </button>
          </div>

          {/* Register Business CTA */}
          <button
            type="button"
            className="btn-register-nav"
            onClick={() => setIsBusinessModalOpen(true)}
          >
            <PlusCircle size={16} />
            <span>{t.registerBusiness}</span>
          </button>
        </div>
      </header>

      {/* LOCATION PICKING BANNER (for Business Registration) */}
      {isPickingLocation && (
        <div className="picking-banner glass-panel">
          <MapPin size={18} className="pulse-icon" />
          <span>{t.pickingLocationBanner}</span>
          <button
            type="button"
            className="picking-cancel-btn"
            onClick={() => {
              setIsPickingLocation(false);
              setIsBusinessModalOpen(true);
            }}
          >
            <X size={14} /> {t.cancelPicking}
          </button>
        </div>
      )}

      {/* INTERACTIVE HOME LANDING HERO OVER LIVE 3D SATELLITE SUHAREKA */}
      {!isPickingLocation && viewMode === 'home' && (
        <LandingHero
          lang={lang}
          totalPois={allPois.length}
          totalTrails={WALKING_TRAILS.length}
          mappedBusinessesCount={
            allPois.filter((p) => p.category === 'biznes').length
          }
          onExplore3D={(cat) => handleEnterExplore(cat || 'all')}
          onStartFreeWalk3D={() => handleStartFreeWalkAt(SUHAREKA_CENTER)}
          onStartWalk360={() => {
            setCustomWalkSpot(null);
            setIsFlyingOver(false);
            setViewMode('walk');
          }}
          onOpenBusinessModal={() => setIsBusinessModalOpen(true)}
        />
      )}

      {!isPickingLocation && viewMode === 'explore' && (
        <aside className="explore-sidebar glass-panel">
          <div className="explore-search-box">
            <Search size={16} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
            />
            {searchQuery && (
              <button
                type="button"
                className="clear-search-btn"
                onClick={() => setSearchQuery('')}
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div className="category-pills">
            <button
              type="button"
              className={`cat-pill ${activeCategory === 'all' ? 'active' : ''}`}
              onClick={() => setActiveCategory('all')}
            >
              {t.allCategories}
            </button>
            <button
              type="button"
              className={`cat-pill ${
                activeCategory === 'trails' ? 'active' : ''
              }`}
              onClick={() => setActiveCategory('trails')}
            >
              <Footprints size={13} />
              {t.walkingTrails}
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`cat-pill ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                <span
                  className="cat-dot"
                  style={{ background: CATEGORY_COLORS[cat] }}
                />
                {t.categories[cat]}
              </button>
            ))}
          </div>

          {/* Directory List */}
          <div className="explore-list">
            {activeCategory === 'trails' ? (
              WALKING_TRAILS.map((trail) => (
                <button
                  key={trail.id}
                  type="button"
                  className={`explore-item ${
                    selectedTrail?.id === trail.id ? 'is-selected' : ''
                  }`}
                  onClick={() => handleSelectTrail(trail)}
                >
                  <span
                    className="explore-item-bar"
                    style={{ background: trail.color }}
                  />
                  <div className="explore-item-body">
                    <div className="explore-item-title">{trail.name[lang]}</div>
                    <div className="explore-item-sub">
                      {trail.distanceKm} km • {trail.durationMin} min •{' '}
                      {trail.difficulty === 'easy' ? t.easy : t.moderate}
                    </div>
                  </div>
                </button>
              ))
            ) : (
              filteredExplorePois.map((poi) => (
                <button
                  key={poi.id}
                  type="button"
                  className={`explore-item ${
                    selectedPoi?.id === poi.id ? 'is-selected' : ''
                  }`}
                  onClick={() => handleSelectPoi(poi)}
                >
                  <span
                    className="explore-item-bar"
                    style={{ background: CATEGORY_COLORS[poi.category] }}
                  />
                  <div className="explore-item-body">
                    <div className="explore-item-title">
                      {poi.name[lang]}
                      {poi.isUserRegistered && (
                        <span className="inline-star">★</span>
                      )}
                    </div>
                    <div className="explore-item-sub">{poi.shortDesc[lang]}</div>
                  </div>
                </button>
              ))
            )}
          </div>

          {/* Explore Footer Stats */}
          <div className="explore-footer">
            <span>
              <MapPin size={13} /> {allPois.length} {t.pointsCount}
            </span>
            <span>
              <Footprints size={13} /> {WALKING_TRAILS.length} {t.trailsCount}
            </span>
            <span>
              <Building2 size={13} />{' '}
              {allPois.filter((p) => p.category === 'biznes').length}{' '}
              {t.businessesCount}
            </span>
          </div>
        </aside>
      )}

      {/* RIGHT SIDE: SELECTED POI / TRAIL DETAIL DRAWER */}
      {viewMode === 'explore' && (
        <DetailDrawer
          lang={lang}
          poi={selectedPoi}
          trail={selectedTrail}
          isOrbiting={isFlyingOver}
          isAnimatingTrail={isAnimatingTrail}
          onClose={() => {
            setSelectedPoi(null);
            setSelectedTrail(null);
            setIsAnimatingTrail(false);
          }}
          onToggleOrbit={() => setIsFlyingOver((v) => !v)}
          onToggleTrailAnimation={() => setIsAnimatingTrail((v) => !v)}
          onOpenWalkingTour={handleOpenPoiInWalkTour}
          onStartFreeWalkAtPoi={(poi) =>
            handleStartFreeWalkAt(poi.coordinates, poi.camera?.bearing ?? -25)
          }
        />
      )}

      {/* FULL-SCREEN 360° INTERACTIVE WALKING TOUR */}
      {viewMode === 'walk' && (
        <WalkingTourView
          lang={lang}
          pois={allPois}
          customSpot={customWalkSpot}
          onBackTo3D={(coords) => {
            setViewMode('explore');
            if (coords) {
              setCameraTarget({
                center: coords,
                zoom: 17.4,
                pitch: 64,
                bearing: -25,
                duration: 1400,
                nonce: Date.now(),
              });
            }
          }}
          onStartFreeWalk3D={(coords) =>
            handleStartFreeWalkAt(coords || SUHAREKA_CENTER)
          }
        />
      )}

      {/* FREE-ROAM 3D WALK PAD (WASD + On-screen buttons — works at Ambullanta, Schools, Hills, Everywhere!) */}
      {viewMode !== 'walk' && isFreeWalk3D && (
        <div className="free-walk-pad glass-panel">
          <div className="free-walk-header">
            <span>
              🚶{' '}
              {lang === 'sq'
                ? 'Ecje e Lirë 3D (W/A/S/D ose Shigjetat)'
                : lang === 'de'
                ? 'Freier 3D-Rundgang (W/A/S/D)'
                : 'Free 3D Walk (W/A/S/D or Arrows)'}
            </span>
            <button
              type="button"
              className="walk-pad-close"
              onClick={() => setIsFreeWalk3D(false)}
            >
              <X size={14} />
            </button>
          </div>
          <div className="free-walk-controls">
            <button
              type="button"
              className="walk-key-btn"
              onClick={() => triggerWalkStep(0, -18)}
              title="Left (A)"
            >
              ←
            </button>
            <button
              type="button"
              className="walk-key-btn walk-key-fwd"
              onClick={() => triggerWalkStep(0.00022, 0)}
              title="Forward (W)"
            >
              ↑
            </button>
            <button
              type="button"
              className="walk-key-btn"
              onClick={() => triggerWalkStep(-0.00018, 0)}
              title="Back (S)"
            >
              ↓
            </button>
            <button
              type="button"
              className="walk-key-btn"
              onClick={() => triggerWalkStep(0, 18)}
              title="Right (D)"
            >
              →
            </button>
          </div>
        </div>
      )}

      {/* FLOATING BOTTOM 3D CONTROLS BAR */}
      {viewMode === 'explore' && (
        <div className="floating-bottom-controls">
          <div className="city-bounds-chip glass-panel">
            <span className="live-dot" />
            <span>{t.cityBoundsNotice}</span>
          </div>

          <div className="camera-actions-group glass-panel">
            <button
              type="button"
              className={`cam-btn ${isFreeWalk3D ? 'active' : ''}`}
              onClick={() => {
                if (isFreeWalk3D) {
                  setIsFreeWalk3D(false);
                } else {
                  handleStartFreeWalkAt(
                    selectedPoi?.coordinates || [20.8249122, 42.3543634]
                  );
                }
              }}
            >
              <Footprints size={15} />
              <span>
                {lang === 'sq'
                  ? 'Ecje 3D'
                  : lang === 'de'
                  ? '3D-Walk'
                  : '3D Walk'}
              </span>
            </button>
            <button
              type="button"
              className={`cam-btn ${isFlyingOver ? 'active' : ''}`}
              onClick={() => setIsFlyingOver((v) => !v)}
            >
              <Orbit size={15} />
              <span>{isFlyingOver ? t.stopFlyover : t.droneFlyover}</span>
            </button>
            <button type="button" className="cam-btn" onClick={handleResetView}>
              <RotateCcw size={15} />
              <span>{t.resetView}</span>
            </button>
          </div>
        </div>
      )}

      {/* BUSINESS REGISTRATION MODAL */}
      <BusinessModal
        lang={lang}
        isOpen={isBusinessModalOpen}
        pickedCoords={pickedCoords}
        customBusinesses={customBusinesses}
        onClose={() => setIsBusinessModalOpen(false)}
        onStartPickingLocation={handleStartPickingLocation}
        onRegisterBusiness={handleRegisterBusiness}
        onDeleteBusiness={handleDeleteBusiness}
        onViewBusiness={(biz) => {
          setViewMode('explore');
          handleSelectPoi(biz);
        }}
      />

      {/* TOAST NOTIFICATION */}
      {toastMessage && (
        <div className="toast-notification glass-panel">{toastMessage}</div>
      )}
    </div>
  );
}
