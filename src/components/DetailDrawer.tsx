import React from 'react';
import {
  Clock,
  ExternalLink,
  Footprints,
  Globe,
  MapPin,
  Navigation,
  Orbit,
  Phone,
  Play,
  Square,
  Star,
  X,
} from 'lucide-react';
import { Language, POI, WalkingTrail } from '../types';
import { UI_TEXT } from '../data/i18n';
import { CATEGORY_COLORS } from '../data/suharekaData';

interface DetailDrawerProps {
  lang: Language;
  poi: POI | null;
  trail: WalkingTrail | null;
  isOrbiting: boolean;
  isAnimatingTrail: boolean;
  onClose: () => void;
  onToggleOrbit: () => void;
  onToggleTrailAnimation: () => void;
  onOpenWalkingTour?: (poi: POI) => void;
  onStartFreeWalkAtPoi?: (poi: POI) => void;
}

export const DetailDrawer: React.FC<DetailDrawerProps> = ({
  lang,
  poi,
  trail,
  isOrbiting,
  isAnimatingTrail,
  onClose,
  onToggleOrbit,
  onToggleTrailAnimation,
  onOpenWalkingTour,
  onStartFreeWalkAtPoi,
}) => {
  const t = UI_TEXT[lang];

  if (!poi && !trail) return null;

  if (poi) {
    const color = CATEGORY_COLORS[poi.category];
    const [lng, lat] = poi.coordinates;
    const streetViewUrl = `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${lat},${lng}`;
    const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;

    return (
      <div className="detail-drawer glass-panel animate-slide-in">
        <button
          type="button"
          className="drawer-close-btn"
          onClick={onClose}
          aria-label="Close"
        >
          <X size={18} />
        </button>

        <div className="drawer-badges">
          <span className="drawer-cat-pill" style={{ background: color }}>
            {t.categories[poi.category]}
          </span>
          {poi.subcategory && (
            <span className="drawer-sub-pill">
              {t.subcategories[poi.subcategory]}
            </span>
          )}
          {poi.isUserRegistered && (
            <span className="drawer-registered-pill">
              ★ {t.registeredBadge}
            </span>
          )}
        </div>

        <h3 className="drawer-title">{poi.name[lang]}</h3>

        {poi.rating && (
          <div className="drawer-rating">
            <Star size={14} fill="#f59e0b" color="#f59e0b" />
            <span>{poi.rating.toFixed(1)}</span>
          </div>
        )}

        <p className="drawer-desc">{poi.description[lang]}</p>

        <div className="drawer-meta-list">
          <div className="meta-item">
            <MapPin size={15} />
            <div>
              <span className="meta-label">{t.address}</span>
              <span className="meta-value">{poi.address}</span>
            </div>
          </div>

          {poi.hours && (
            <div className="meta-item">
              <Clock size={15} />
              <div>
                <span className="meta-label">{t.hours}</span>
                <span className="meta-value">{poi.hours[lang]}</span>
              </div>
            </div>
          )}

          {poi.phone && (
            <div className="meta-item">
              <Phone size={15} />
              <div>
                <span className="meta-label">{t.phone}</span>
                <a href={`tel:${poi.phone}`} className="meta-value meta-link">
                  {poi.phone}
                </a>
              </div>
            </div>
          )}

          {poi.website && (
            <div className="meta-item">
              <Globe size={15} />
              <div>
                <span className="meta-label">{t.website}</span>
                <a
                  href={
                    poi.website.startsWith('http')
                      ? poi.website
                      : `https://${poi.website}`
                  }
                  target="_blank"
                  rel="noreferrer"
                  className="meta-value meta-link"
                >
                  {poi.website}
                </a>
              </div>
            </div>
          )}
        </div>

        <div className="drawer-actions">
          <button
            type="button"
            className={`btn-action ${isOrbiting ? 'is-active' : ''}`}
            onClick={onToggleOrbit}
          >
            <Orbit size={15} />
            {isOrbiting ? t.stopOrbit : t.orbit360}
          </button>

          {onOpenWalkingTour ? (
            <button
              type="button"
              className="btn-action"
              onClick={() => onOpenWalkingTour(poi)}
            >
              <Footprints size={15} />
              {t.walkMode}
            </button>
          ) : (
            <a
              href={streetViewUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-action"
            >
              <ExternalLink size={15} />
              {t.openStreetView}
            </a>
          )}

          {onStartFreeWalkAtPoi && (
            <button
              type="button"
              className="btn-primary-glow btn-action-full"
              onClick={() => onStartFreeWalkAtPoi(poi)}
            >
              <Footprints size={15} />
              {lang === 'sq'
                ? 'Ecje e Lirë 3D këtu (W/A/S/D)'
                : lang === 'de'
                ? 'Hier in 3D frei spazieren'
                : 'Free 3D Walk Here (W/A/S/D)'}
            </button>
          )}

          <a
            href={directionsUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-action btn-action-full"
          >
            <Navigation size={15} />
            {t.directions}
          </a>
        </div>
      </div>
    );
  }

  if (trail) {
    return (
      <div className="detail-drawer glass-panel animate-slide-in">
        <button
          type="button"
          className="drawer-close-btn"
          onClick={onClose}
          aria-label="Close"
        >
          <X size={18} />
        </button>

        <div className="drawer-badges">
          <span
            className="drawer-cat-pill"
            style={{ background: trail.color }}
          >
            <Footprints size={12} /> {t.walkingTrails}
          </span>
        </div>

        <h3 className="drawer-title">{trail.name[lang]}</h3>
        <p className="drawer-subtitle">{trail.subtitle[lang]}</p>
        <p className="drawer-desc">{trail.description[lang]}</p>

        <div className="trail-stats-grid">
          <div className="trail-stat-card">
            <span className="trail-stat-num">{trail.distanceKm} km</span>
            <span className="trail-stat-lbl">{t.distance}</span>
          </div>
          <div className="trail-stat-card">
            <span className="trail-stat-num">{trail.durationMin} min</span>
            <span className="trail-stat-lbl">{t.duration}</span>
          </div>
          <div className="trail-stat-card">
            <span className="trail-stat-num">
              {trail.difficulty === 'easy' ? t.easy : t.moderate}
            </span>
            <span className="trail-stat-lbl">{t.difficulty}</span>
          </div>
        </div>

        <div className="trail-highlights">
          <span className="highlights-heading">{t.highlights}</span>
          <div className="highlights-chips">
            {trail.highlights.map((h, i) => (
              <span key={i} className="highlight-chip">
                {h[lang]}
              </span>
            ))}
          </div>
        </div>

        <div className="drawer-actions">
          <button
            type="button"
            className={`btn-primary-glow btn-action-full ${
              isAnimatingTrail ? 'is-stop' : ''
            }`}
            onClick={onToggleTrailAnimation}
          >
            {isAnimatingTrail ? <Square size={15} /> : <Play size={15} />}
            {isAnimatingTrail ? t.stopTrail : t.followTrail}
          </button>
        </div>
      </div>
    );
  }

  return null;
};
