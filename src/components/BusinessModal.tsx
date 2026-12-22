import React, { useState, useEffect } from 'react';
import {
  Building2,
  Crosshair,
  MapPin,
  PlusCircle,
  Trash2,
  X,
} from 'lucide-react';
import { BusinessSubcategory, Language, POI } from '../types';
import { UI_TEXT } from '../data/i18n';
import { USER_PIN_COORDS } from '../data/suharekaData';

interface BusinessModalProps {
  lang: Language;
  isOpen: boolean;
  pickedCoords: [number, number] | null;
  customBusinesses: POI[];
  onClose: () => void;
  onStartPickingLocation: () => void;
  onRegisterBusiness: (poi: POI) => void;
  onDeleteBusiness: (id: string) => void;
  onViewBusiness: (poi: POI) => void;
}

const SUBCATEGORIES: BusinessSubcategory[] = [
  'restaurant',
  'hotel',
  'cafe',
  'shop',
  'bakery',
  'service',
];

export const BusinessModal: React.FC<BusinessModalProps> = ({
  lang,
  isOpen,
  pickedCoords,
  customBusinesses,
  onClose,
  onStartPickingLocation,
  onRegisterBusiness,
  onDeleteBusiness,
  onViewBusiness,
}) => {
  const t = UI_TEXT[lang];
  const [activeTab, setActiveTab] = useState<'register' | 'manage'>('register');
  const [name, setName] = useState('');
  const [subcategory, setSubcategory] =
    useState<BusinessSubcategory>('restaurant');
  const [address, setAddress] = useState('Rruga Brigada 123, Suharekë');
  const [phone, setPhone] = useState('');
  const [hours, setHours] = useState('08:00 – 22:00');
  const [website, setWebsite] = useState('');
  const [description, setDescription] = useState('');
  const [coords, setCoords] = useState<[number, number]>(USER_PIN_COORDS);

  useEffect(() => {
    if (pickedCoords) {
      setCoords(pickedCoords);
    }
  }, [pickedCoords]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !address.trim() || !description.trim()) return;

    const newBiz: POI = {
      id: `biz-custom-${Date.now()}`,
      category: 'biznes',
      subcategory,
      name: {
        sq: name.trim(),
        en: name.trim(),
        de: name.trim(),
      },
      shortDesc: {
        sq: description.trim().slice(0, 75),
        en: description.trim().slice(0, 75),
        de: description.trim().slice(0, 75),
      },
      description: {
        sq: description.trim(),
        en: description.trim(),
        de: description.trim(),
      },
      address: address.trim(),
      coordinates: coords,
      height: 28,
      phone: phone.trim() || undefined,
      hours: hours.trim()
        ? { sq: hours.trim(), en: hours.trim(), de: hours.trim() }
        : undefined,
      website: website.trim() || undefined,
      rating: 5.0,
      isUserRegistered: true,
      camera: { zoom: 17.8, pitch: 65, bearing: -30 },
    };

    onRegisterBusiness(newBiz);
    setName('');
    setPhone('');
    setWebsite('');
    setDescription('');
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="business-modal glass-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div className="modal-title-group">
            <div className="modal-icon-badge">
              <Building2 size={20} />
            </div>
            <div>
              <h2>{t.modalTitle}</h2>
              <p>{t.modalSubtitle}</p>
            </div>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        <div className="modal-tabs">
          <button
            type="button"
            className={`modal-tab ${activeTab === 'register' ? 'active' : ''}`}
            onClick={() => setActiveTab('register')}
          >
            <PlusCircle size={15} />
            {t.tabRegister}
          </button>
          <button
            type="button"
            className={`modal-tab ${activeTab === 'manage' ? 'active' : ''}`}
            onClick={() => setActiveTab('manage')}
          >
            <MapPin size={15} />
            {t.tabManage} ({customBusinesses.length})
          </button>
        </div>

        {activeTab === 'register' ? (
          <form className="business-form" onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-field">
                <label>{t.businessName}</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.businessNamePlaceholder}
                />
              </div>

              <div className="form-field">
                <label>{t.businessCategory}</label>
                <select
                  value={subcategory}
                  onChange={(e) =>
                    setSubcategory(e.target.value as BusinessSubcategory)
                  }
                >
                  {SUBCATEGORIES.map((sc) => (
                    <option key={sc} value={sc}>
                      {t.subcategories[sc]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-field">
              <label>{t.businessAddress}</label>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder={t.businessAddressPlaceholder}
              />
            </div>

            <div className="location-picker-box">
              <div className="coords-display">
                <span className="coords-label">{t.coordinatesLabel}</span>
                <code>
                  {coords[1].toFixed(5)}, {coords[0].toFixed(5)}
                </code>
              </div>
              <button
                type="button"
                className="btn-pick-map"
                onClick={onStartPickingLocation}
              >
                <Crosshair size={15} />
                {t.pickLocationBtn}
              </button>
            </div>

            <div className="form-grid-3">
              <div className="form-field">
                <label>{t.businessPhone}</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+383 44 ..."
                />
              </div>
              <div className="form-field">
                <label>{t.businessHours}</label>
                <input
                  type="text"
                  value={hours}
                  onChange={(e) => setHours(e.target.value)}
                  placeholder="08:00 – 22:00"
                />
              </div>
              <div className="form-field">
                <label>{t.businessWebsite}</label>
                <input
                  type="text"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  placeholder="instagram.com/..."
                />
              </div>
            </div>

            <div className="form-field">
              <label>{t.businessDesc}</label>
              <textarea
                rows={3}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={t.businessDescPlaceholder}
              />
            </div>

            <div className="modal-submit-row">
              <button type="submit" className="btn-primary-glow btn-submit-full">
                <PlusCircle size={17} />
                {t.submitBusiness}
              </button>
            </div>
          </form>
        ) : (
          <div className="manage-businesses-list">
            {customBusinesses.length === 0 ? (
              <div className="empty-businesses">
                <Building2 size={32} />
                <p>{t.noCustomBusinesses}</p>
              </div>
            ) : (
              customBusinesses.map((biz) => (
                <div key={biz.id} className="managed-biz-row">
                  <div className="managed-biz-info">
                    <strong>{biz.name[lang]}</strong>
                    <span>
                      {biz.subcategory ? t.subcategories[biz.subcategory] : ''} •{' '}
                      {biz.address}
                    </span>
                  </div>
                  <div className="managed-biz-actions">
                    <button
                      type="button"
                      className="btn-small-view"
                      onClick={() => {
                        onViewBusiness(biz);
                        onClose();
                      }}
                    >
                      {t.viewOnMap}
                    </button>
                    <button
                      type="button"
                      className="btn-small-del"
                      onClick={() => onDeleteBusiness(biz.id)}
                      title={t.deleteBusiness}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};
