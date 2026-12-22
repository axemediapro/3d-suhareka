export type Language = 'sq' | 'en' | 'de';

export type POICategory =
  | 'komuna'
  | 'policia'
  | 'ambullanta'
  | 'shkolla'
  | 'kulture'
  | 'biznes';

export type BusinessSubcategory =
  | 'restaurant'
  | 'hotel'
  | 'cafe'
  | 'shop'
  | 'bakery'
  | 'service';

export interface LocalizedText {
  sq: string;
  en: string;
  de: string;
}

export interface POI {
  id: string;
  category: POICategory;
  subcategory?: BusinessSubcategory;
  name: LocalizedText;
  shortDesc: LocalizedText;
  description: LocalizedText;
  address: string;
  coordinates: [number, number]; // [lng, lat]
  height?: number; // 3D highlight height in meters
  phone?: string;
  hours?: LocalizedText;
  website?: string;
  rating?: number;
  isUserRegistered?: boolean;
  camera?: {
    zoom?: number;
    pitch?: number;
    bearing?: number;
  };
}

export interface WalkingTrail {
  id: string;
  name: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  distanceKm: number;
  durationMin: number;
  difficulty: 'easy' | 'moderate';
  color: string;
  coordinates: [number, number][]; // [lng, lat][]
  highlights: LocalizedText[];
  camera: {
    center: [number, number];
    zoom: number;
    pitch: number;
    bearing: number;
  };
}

export interface TourChapter {
  id: string;
  badge: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  stats?: {
    label: LocalizedText;
    value: string;
  }[];
  camera: {
    center: [number, number];
    zoom: number;
    pitch: number;
    bearing: number;
  };
  focusCategory?: POICategory | 'all' | 'trails';
  focusPoiId?: string;
  focusTrailId?: string;
  ctaType?: 'register-business' | 'start-explore';
}

export type MapTheme = 'day' | 'sunset' | 'night';
export type MapStyleMode = 'satellite' | 'vector';
export type ViewMode = 'home' | 'explore' | 'walk';
