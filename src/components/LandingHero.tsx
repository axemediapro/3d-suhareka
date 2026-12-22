import React from 'react';
import {
  ArrowRight,
  Building2,
  Compass,
  Eye,
  Footprints,
  MapPin,
  PlusCircle,
  Users,
} from 'lucide-react';
import { Language, POICategory } from '../types';
import { UI_TEXT } from '../data/i18n';
import { CATEGORY_COLORS } from '../data/suharekaData';

interface LandingHeroProps {
  lang: Language;
  totalPois: number;
  totalTrails: number;
  mappedBusinessesCount: number;
  onExplore3D: (category?: POICategory | 'all' | 'trails') => void;
  onStartFreeWalk3D: () => void;
  onStartWalk360: () => void;
  onOpenBusinessModal: () => void;
}

const QUICK_CATS: (POICategory | 'trails')[] = [
  'komuna',
  'policia',
  'ambullanta',
  'shkolla',
  'trails',
  'biznes',
];

export const LandingHero: React.FC<LandingHeroProps> = ({
  lang,
  totalPois,
  totalTrails,
  mappedBusinessesCount,
  onExplore3D,
  onStartFreeWalk3D,
  onStartWalk360,
  onOpenBusinessModal,
}) => {
  const t = UI_TEXT[lang];
  const activeBusinessesDisplay = 1450 + mappedBusinessesCount;

  return (
    <div className="landing-hero-overlay">
      <div className="landing-hero-card glass-panel">
        {/* Top Live City Pill */}
        <div className="hero-top-pill">
          <span className="live-dot" />
          <span>{t.heroBadge}</span>
        </div>

        {/* Hero Heading */}
        <h1 className="hero-main-title">{t.heroTitle}</h1>
        <p className="hero-main-subtitle">{t.heroSubtitle}</p>

        {/* Live City Statistics Grid: Population, Active Businesses, Trails, 3D Objects */}
        <div className="hero-stats-grid">
          <div className="hero-stat-tile">
            <div className="hero-stat-icon icon-sky">
              <Users size={18} />
            </div>
            <div className="hero-stat-info">
              <span className="hero-stat-value">59,722</span>
              <span className="hero-stat-label">{t.statPopulation}</span>
              <span className="hero-stat-sub">{t.statPopulationSub}</span>
            </div>
          </div>

          <button
            type="button"
            className="hero-stat-tile is-clickable"
            onClick={() => onExplore3D('biznes')}
          >
            <div className="hero-stat-icon icon-amber">
              <Building2 size={18} />
            </div>
            <div className="hero-stat-info">
              <span className="hero-stat-value">
                {activeBusinessesDisplay.toLocaleString()}+
              </span>
              <span className="hero-stat-label">{t.statBusinesses}</span>
              <span className="hero-stat-sub">
                {mappedBusinessesCount} {t.statBusinessesSub}
              </span>
            </div>
          </button>

          <button
            type="button"
            className="hero-stat-tile is-clickable"
            onClick={() => onExplore3D('trails')}
          >
            <div className="hero-stat-icon icon-emerald">
              <Footprints size={18} />
            </div>
            <div className="hero-stat-info">
              <span className="hero-stat-value">{totalTrails}</span>
              <span className="hero-stat-label">{t.statTrails}</span>
              <span className="hero-stat-sub">{t.statTrailsSub}</span>
            </div>
          </button>

          <button
            type="button"
            className="hero-stat-tile is-clickable"
            onClick={() => onExplore3D('all')}
          >
            <div className="hero-stat-icon icon-violet">
              <MapPin size={18} />
            </div>
            <div className="hero-stat-info">
              <span className="hero-stat-value">{totalPois}</span>
              <span className="hero-stat-label">{t.statLandmarks}</span>
              <span className="hero-stat-sub">{t.statLandmarksSub}</span>
            </div>
          </button>
        </div>

        {/* Main Interactive CTAs (3D Map primary, 3D Walk & 360° optional!) */}
        <div className="hero-cta-group">
          <button
            type="button"
            className="btn-hero-primary"
            onClick={() => onExplore3D('all')}
          >
            <Compass size={18} />
            <span>{t.ctaExplore3D}</span>
            <ArrowRight size={16} />
          </button>

          <button
            type="button"
            className="btn-hero-secondary"
            onClick={onStartFreeWalk3D}
          >
            <Footprints size={17} />
            <span>{t.ctaFreeWalk3D}</span>
          </button>

          <button
            type="button"
            className="btn-hero-secondary"
            onClick={onStartWalk360}
          >
            <Eye size={17} />
            <span>{t.ctaWalk360}</span>
          </button>

          <button
            type="button"
            className="btn-hero-amber"
            onClick={onOpenBusinessModal}
          >
            <PlusCircle size={17} />
            <span>{t.registerBusiness}</span>
          </button>
        </div>

        {/* Interactive Quick-Jump Category Pills */}
        <div className="hero-quick-bar">
          <span className="hero-quick-label">{t.quickJumpLabel}</span>
          <div className="hero-quick-pills">
            {QUICK_CATS.map((cat) => {
              const isTrail = cat === 'trails';
              const color = isTrail ? '#22c55e' : CATEGORY_COLORS[cat];
              const label = isTrail ? t.walkingTrails : t.categories[cat];
              return (
                <button
                  key={cat}
                  type="button"
                  className="hero-quick-pill"
                  onClick={() => onExplore3D(cat)}
                >
                  <span
                    className="hero-quick-dot"
                    style={{ background: color }}
                  />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
