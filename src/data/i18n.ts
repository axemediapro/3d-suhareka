import { Language, POICategory, BusinessSubcategory } from '../types';

export const UI_TEXT: Record<
  Language,
  {
    brandTitle: string;
    brandSubtitle: string;
    homeMode: string;
    exploreMode: string;
    walkMode: string;
    heroBadge: string;
    heroTitle: string;
    heroSubtitle: string;
    statPopulation: string;
    statPopulationSub: string;
    statBusinesses: string;
    statBusinessesSub: string;
    statTrails: string;
    statTrailsSub: string;
    statLandmarks: string;
    statLandmarksSub: string;
    ctaExplore3D: string;
    ctaFreeWalk3D: string;
    ctaWalk360: string;
    quickJumpLabel: string;
    walkTourTitle: string;
    walkTourHint: string;
    walkStop: string;
    autoWalk: string;
    pauseWalk: string;
    backTo3D: string;
    nearbyLandmarks: string;
    clickToWalkHere: string;
    toggleTooltips: string;
    dirAhead: string;
    dirRight: string;
    dirLeft: string;
    dirBehind: string;
    registerBusiness: string;
    droneFlyover: string;
    stopFlyover: string;
    resetView: string;
    searchPlaceholder: string;
    allCategories: string;
    walkingTrails: string;
    scrollToExplore: string;
    chapter: string;
    of: string;
    nextChapter: string;
    prevChapter: string;
    flyToLocation: string;
    orbit360: string;
    stopOrbit: string;
    openStreetView: string;
    directions: string;
    address: string;
    phone: string;
    hours: string;
    website: string;
    distance: string;
    duration: string;
    difficulty: string;
    easy: string;
    moderate: string;
    highlights: string;
    followTrail: string;
    stopTrail: string;
    themeDay: string;
    themeSunset: string;
    themeNight: string;
    satelliteView: string;
    vectorView: string;
    cityBoundsNotice: string;
    // Business Registration Modal
    modalTitle: string;
    modalSubtitle: string;
    tabRegister: string;
    tabManage: string;
    businessName: string;
    businessNamePlaceholder: string;
    businessCategory: string;
    businessAddress: string;
    businessAddressPlaceholder: string;
    businessPhone: string;
    businessHours: string;
    businessWebsite: string;
    businessDesc: string;
    businessDescPlaceholder: string;
    pickLocationBtn: string;
    pickingLocationBanner: string;
    cancelPicking: string;
    coordinatesLabel: string;
    submitBusiness: string;
    businessAddedToast: string;
    noCustomBusinesses: string;
    deleteBusiness: string;
    viewOnMap: string;
    registeredBadge: string;
    pointsCount: string;
    trailsCount: string;
    businessesCount: string;
    categories: Record<POICategory, string>;
    subcategories: Record<BusinessSubcategory, string>;
    quickControlsHint: string;
  }
> = {
  sq: {
    brandTitle: 'Suhareka 3D',
    brandSubtitle: 'Udhërrëfyesi Interaktiv i Qytetit',
    homeMode: 'Ballina',
    exploreMode: 'Harta 3D',
    walkMode: 'Ecje 360°',
    heroBadge: 'Suharekë / Therandë 23000 • Kosovë',
    heroTitle: 'Zbulo Suharekën në 3D',
    heroSubtitle:
      'Udhërrëfyesi interaktiv 3D me pamje satelitore, institucione publike, shtigje ecjeje, biznese lokale dhe ecje virtuale 3D kur të dëshironi.',
    statPopulation: 'Popullsia',
    statPopulationSub: 'Komuna (~10,500+ Qyteti)',
    statBusinesses: 'Biznese Aktive',
    statBusinessesSub: 'në hartën 3D',
    statTrails: 'Shtigje Ecje',
    statTrailsSub: 'Mali 13 Qershori & Qendra',
    statLandmarks: 'Objekte 3D',
    statLandmarksSub: 'Komuna, Policia, Shkolla...',
    ctaExplore3D: 'Eksploro Hartën 3D',
    ctaFreeWalk3D: 'Ecje 3D (Opsionale)',
    ctaWalk360: 'Street View 360°',
    quickJumpLabel: 'Shko direkt te:',
    walkTourTitle: 'Ecje Virtuale 360° nëpër Suharekë',
    walkTourHint: 'Kliko shigjetat në rrugë për të ecur ose rrotullo 360° me miun',
    walkStop: 'Ndalesa',
    autoWalk: 'Ecje Automatike',
    pauseWalk: 'Ndalo',
    backTo3D: 'Kthehu në 3D',
    nearbyLandmarks: 'Objektet Afër Teje',
    clickToWalkHere: 'Kliko për të ecur këtu në 360°',
    toggleTooltips: 'Tooltips 360°',
    dirAhead: 'Përpara',
    dirRight: 'Djathtas',
    dirLeft: 'Majtas',
    dirBehind: 'Prapa',
    registerBusiness: 'Regjistro Biznesin',
    droneFlyover: 'Fluturim 3D',
    stopFlyover: 'Ndalo Fluturimin',
    resetView: 'Pamja Fillestare',
    searchPlaceholder: 'Kërko komunën, policinë, shkolla, biznese...',
    allCategories: 'Të gjitha',
    walkingTrails: 'Shtigjet e Ecjes',
    scrollToExplore: 'Bëj scroll për të fluturuar mbi Suharekë',
    chapter: 'Kapitulli',
    of: 'nga',
    nextChapter: 'Tjetri',
    prevChapter: 'Prapa',
    flyToLocation: 'Fluturo këtu',
    orbit360: 'Rrotullim 360°',
    stopOrbit: 'Ndalo 360°',
    openStreetView: 'Hap në Street View',
    directions: 'Udhëzime Google Maps',
    address: 'Adresa',
    phone: 'Telefoni',
    hours: 'Orari',
    website: 'Uebfaqja / Rrjete Sociale',
    distance: 'Distanca',
    duration: 'Kohëzgjatja',
    difficulty: 'Vështirësia',
    easy: 'E lehtë',
    moderate: 'Mesatare',
    highlights: 'Pikat Kryesore',
    followTrail: 'Ndiq Shtegun në 3D',
    stopTrail: 'Ndalo Animacionin',
    themeDay: 'Ditë',
    themeSunset: 'Perëndim',
    themeNight: 'Natë',
    satelliteView: 'Satelit 3D',
    vectorView: 'Hartë 3D',
    cityBoundsNotice: 'Vetëm Qyteti i Suharekës (Therandë 23000)',
    modalTitle: 'Regjistro Biznesin në Suhareka 3D',
    modalSubtitle: 'Shto biznesin tënd në hartën interaktive 3D për turistët dhe qytetarët.',
    tabRegister: 'Shto Biznes të Ri',
    tabManage: 'Bizneset e Regjistruara',
    businessName: 'Emri i Biznesit *',
    businessNamePlaceholder: 'p.sh. Kafe Bar Theranda',
    businessCategory: 'Lloji i Biznesit',
    businessAddress: 'Adresa në Suharekë *',
    businessAddressPlaceholder: 'p.sh. Rruga Brigada 123, Nr. 45',
    businessPhone: 'Numri i Telefonit',
    businessHours: 'Orari i Punës',
    businessWebsite: 'Uebfaqja ose Instagram',
    businessDesc: 'Përshkrimi i shkurtër *',
    businessDescPlaceholder: 'Përshkruani shërbimet, specialitetet dhe atmosferën e biznesit...',
    pickLocationBtn: 'Zgjedh lokacionin në Hartën 3D',
    pickingLocationBanner: 'Kliko kudo në hartën 3D të Suharekës për të vendosur pikën e biznesit',
    cancelPicking: 'Anulo',
    coordinatesLabel: 'Koordinatat (Gjerësia, Gjatësia)',
    submitBusiness: 'Publiko në Hartën 3D',
    businessAddedToast: 'Biznesi u regjistrua me sukses në hartën 3D!',
    noCustomBusinesses: 'Ende nuk keni regjistruar biznese shtesë. Klikoni "Shto Biznes të Ri" për ta vendosur biznesin tuaj në hartë.',
    deleteBusiness: 'Fshij',
    viewOnMap: 'Shiko në 3D',
    registeredBadge: 'I Regjistruar',
    pointsCount: 'Lokacione',
    trailsCount: 'Shtigje',
    businessesCount: 'Biznese',
    categories: {
      komuna: 'Komuna',
      policia: 'Policia',
      ambullanta: 'Ambullanta',
      shkolla: 'Shkolla',
      kulture: 'Kulturë & Qendra',
      biznes: 'Biznese',
    },
    subcategories: {
      restaurant: 'Restorant',
      hotel: 'Hotel',
      cafe: 'Kafene & Lounge',
      shop: 'Dyqan & Tregti',
      bakery: 'Furrë & Ëmbëltore',
      service: 'Shërbime',
    },
    quickControlsHint: 'Zvarrit për lëvizje • Kliko djathtas + zvarrit për rrotullim 3D',
  },
  en: {
    brandTitle: 'Suhareka 3D',
    brandSubtitle: 'Interactive 3D Tourist City Guide',
    homeMode: 'Home',
    exploreMode: '3D Map',
    walkMode: '360° Walk',
    heroBadge: 'Suhareka / Therandë 23000 • Kosovo',
    heroTitle: 'Discover Suhareka in 3D',
    heroSubtitle:
      'Interactive 3D satellite city guide with public institutions, scenic walking trails, active local businesses, and optional 3D street walking.',
    statPopulation: 'Population',
    statPopulationSub: 'Municipality (~10,500+ City)',
    statBusinesses: 'Active Businesses',
    statBusinessesSub: 'pinned on 3D map',
    statTrails: 'Walking Trails',
    statTrailsSub: '13 Qershori Hill & Center',
    statLandmarks: '3D Landmarks',
    statLandmarksSub: 'City Hall, Police, Schools...',
    ctaExplore3D: 'Explore 3D Map',
    ctaFreeWalk3D: '3D Street Walk (Optional)',
    ctaWalk360: '360° Street View',
    quickJumpLabel: 'Jump straight to:',
    walkTourTitle: '360° Street Walking Tour of Suhareka',
    walkTourHint: 'Click street arrows to walk forward or drag to look around 360°',
    walkStop: 'Stop',
    autoWalk: 'Auto Tour',
    pauseWalk: 'Pause',
    backTo3D: 'Back to 3D Map',
    nearbyLandmarks: 'Nearby Landmarks',
    clickToWalkHere: 'Click to walk here in 360°',
    toggleTooltips: '360° Tooltips',
    dirAhead: 'Ahead',
    dirRight: 'Right',
    dirLeft: 'Left',
    dirBehind: 'Behind',
    registerBusiness: 'Register Business',
    droneFlyover: '3D Flyover',
    stopFlyover: 'Stop Flyover',
    resetView: 'Reset View',
    searchPlaceholder: 'Search municipality, police, schools, businesses...',
    allCategories: 'All',
    walkingTrails: 'Walking Trails',
    scrollToExplore: 'Scroll down to fly over Suhareka in 3D',
    chapter: 'Chapter',
    of: 'of',
    nextChapter: 'Next',
    prevChapter: 'Back',
    flyToLocation: 'Fly Here',
    orbit360: '360° Orbit',
    stopOrbit: 'Stop 360°',
    openStreetView: 'Open Street View',
    directions: 'Google Maps Directions',
    address: 'Address',
    phone: 'Phone',
    hours: 'Opening Hours',
    website: 'Website / Social',
    distance: 'Distance',
    duration: 'Duration',
    difficulty: 'Difficulty',
    easy: 'Easy',
    moderate: 'Moderate',
    highlights: 'Highlights',
    followTrail: 'Animate Trail in 3D',
    stopTrail: 'Stop Animation',
    themeDay: 'Day',
    themeSunset: 'Sunset',
    themeNight: 'Night',
    satelliteView: 'Satellite 3D',
    vectorView: '3D Map',
    cityBoundsNotice: 'Suhareka City Only (Therandë 23000)',
    modalTitle: 'Register a Business in Suhareka 3D',
    modalSubtitle: 'Pin your local business directly onto the interactive 3D tourist map.',
    tabRegister: 'Add New Business',
    tabManage: 'Registered Businesses',
    businessName: 'Business Name *',
    businessNamePlaceholder: 'e.g. Cafe Bar Theranda',
    businessCategory: 'Business Type',
    businessAddress: 'Address in Suhareka *',
    businessAddressPlaceholder: 'e.g. Rruga Brigada 123, No. 45',
    businessPhone: 'Phone Number',
    businessHours: 'Opening Hours',
    businessWebsite: 'Website or Instagram',
    businessDesc: 'Short Description *',
    businessDescPlaceholder: 'Describe your services, specialties, and atmosphere for visitors...',
    pickLocationBtn: 'Pick Location on 3D Map',
    pickingLocationBanner: 'Click anywhere on the 3D map of Suhareka to place your business pin',
    cancelPicking: 'Cancel',
    coordinatesLabel: 'Coordinates (Lat, Lng)',
    submitBusiness: 'Publish on 3D Map',
    businessAddedToast: 'Business successfully registered on the 3D map!',
    noCustomBusinesses: 'No custom businesses added yet. Use "Add New Business" to pin your business on the 3D map.',
    deleteBusiness: 'Delete',
    viewOnMap: 'View in 3D',
    registeredBadge: 'Registered',
    pointsCount: 'Landmarks',
    trailsCount: 'Trails',
    businessesCount: 'Businesses',
    categories: {
      komuna: 'Municipality',
      policia: 'Police',
      ambullanta: 'Health Clinic',
      shkolla: 'Schools',
      kulture: 'Culture & Center',
      biznes: 'Businesses',
    },
    subcategories: {
      restaurant: 'Restaurant',
      hotel: 'Hotel',
      cafe: 'Cafe & Lounge',
      shop: 'Shop & Retail',
      bakery: 'Bakery & Pastry',
      service: 'Services',
    },
    quickControlsHint: 'Drag to pan • Right-click + drag to tilt & rotate in 3D',
  },
  de: {
    brandTitle: 'Suhareka 3D',
    brandSubtitle: 'Interaktiver 3D-Stadtführer',
    homeMode: 'Startseite',
    exploreMode: '3D-Karte',
    walkMode: '360°-Rundgang',
    heroBadge: 'Suhareka / Therandë 23000 • Kosovo',
    heroTitle: 'Entdecke Suhareka in 3D',
    heroSubtitle:
      'Interaktiver 3D-Satelliten-Stadtführer mit öffentlichen Einrichtungen, Wanderwegen, aktiven Geschäften und optionalem 3D-Rundgang.',
    statPopulation: 'Bevölkerung',
    statPopulationSub: 'Gemeinde (~10.500+ Stadt)',
    statBusinesses: 'Aktive Geschäfte',
    statBusinessesSub: 'auf der 3D-Karte',
    statTrails: 'Wanderwege',
    statTrailsSub: 'Hügel 13 Qershori & Zentrum',
    statLandmarks: '3D-Orte',
    statLandmarksSub: 'Rathaus, Polizei, Schulen...',
    ctaExplore3D: '3D-Karte erkunden',
    ctaFreeWalk3D: '3D-Rundgang (Optional)',
    ctaWalk360: '360° Street View',
    quickJumpLabel: 'Direkt springen zu:',
    walkTourTitle: '360°-Straßenrundgang durch Suhareka',
    walkTourHint: 'Klicken Sie auf Straßenpfeile zum Weitergehen oder ziehen Sie für 360°-Blick',
    walkStop: 'Stopp',
    autoWalk: 'Auto-Tour',
    pauseWalk: 'Pause',
    backTo3D: 'Zurück zur 3D-Karte',
    nearbyLandmarks: 'Orte in der Nähe',
    clickToWalkHere: 'Klicken für 360°-Ansicht',
    toggleTooltips: '360°-Tooltips',
    dirAhead: 'Voraus',
    dirRight: 'Rechts',
    dirLeft: 'Links',
    dirBehind: 'Hinten',
    registerBusiness: 'Geschäft eintragen',
    droneFlyover: '3D-Rundflug',
    stopFlyover: 'Flug stoppen',
    resetView: 'Ansicht zurücksetzen',
    searchPlaceholder: 'Gemeinde, Polizei, Schulen, Geschäfte suchen...',
    allCategories: 'Alle',
    walkingTrails: 'Wanderwege',
    scrollToExplore: 'Scrollen Sie für einen 3D-Flug über Suhareka',
    chapter: 'Kapitel',
    of: 'von',
    nextChapter: 'Weiter',
    prevChapter: 'Zurück',
    flyToLocation: 'Hierher fliegen',
    orbit360: '360°-Drehung',
    stopOrbit: 'Stoppen',
    openStreetView: 'Street View öffnen',
    directions: 'Google Maps Route',
    address: 'Adresse',
    phone: 'Telefon',
    hours: 'Öffnungszeiten',
    website: 'Webseite / Social',
    distance: 'Distanz',
    duration: 'Dauer',
    difficulty: 'Schwierigkeit',
    easy: 'Leicht',
    moderate: 'Mittel',
    highlights: 'Highlights',
    followTrail: 'Weg in 3D animieren',
    stopTrail: 'Animation stoppen',
    themeDay: 'Tag',
    themeSunset: 'Sonnenuntergang',
    themeNight: 'Nacht',
    satelliteView: 'Satellit 3D',
    vectorView: '3D-Karte',
    cityBoundsNotice: 'Nur Stadt Suhareka (Therandë 23000)',
    modalTitle: 'Geschäft in Suhareka 3D eintragen',
    modalSubtitle: 'Fügen Sie Ihr Unternehmen direkt auf der interaktiven 3D-Touristenkarte hinzu.',
    tabRegister: 'Neues Geschäft',
    tabManage: 'Eingetragene Geschäfte',
    businessName: 'Geschäftsname *',
    businessNamePlaceholder: 'z. B. Cafe Bar Theranda',
    businessCategory: 'Kategorie',
    businessAddress: 'Adresse in Suhareka *',
    businessAddressPlaceholder: 'z. B. Rruga Brigada 123, Nr. 45',
    businessPhone: 'Telefonnummer',
    businessHours: 'Öffnungszeiten',
    businessWebsite: 'Webseite oder Instagram',
    businessDesc: 'Kurzbeschreibung *',
    businessDescPlaceholder: 'Beschreiben Sie Ihr Angebot und Ihre Atmosphäre für Besucher...',
    pickLocationBtn: 'Standort auf 3D-Karte wählen',
    pickingLocationBanner: 'Klicken Sie auf die 3D-Karte von Suhareka, um den Standort festzulegen',
    cancelPicking: 'Abbrechen',
    coordinatesLabel: 'Koordinaten (Lat, Lng)',
    submitBusiness: 'Auf 3D-Karte veröffentlichen',
    businessAddedToast: 'Geschäft erfolgreich auf der 3D-Karte eingetragen!',
    noCustomBusinesses: 'Noch keine eigenen Geschäfte eingetragen. Nutzen Sie „Neues Geschäft“, um ein Unternehmen hinzuzufügen.',
    deleteBusiness: 'Löschen',
    viewOnMap: 'In 3D ansehen',
    registeredBadge: 'Registriert',
    pointsCount: 'Orte',
    trailsCount: 'Wege',
    businessesCount: 'Geschäfte',
    categories: {
      komuna: 'Gemeinde',
      policia: 'Polizei',
      ambullanta: 'Klinik / Ambulanz',
      shkolla: 'Schulen',
      kulture: 'Kultur & Zentrum',
      biznes: 'Geschäfte',
    },
    subcategories: {
      restaurant: 'Restaurant',
      hotel: 'Hotel',
      cafe: 'Café & Lounge',
      shop: 'Laden & Handel',
      bakery: 'Bäckerei & Konditorei',
      service: 'Dienstleistung',
    },
    quickControlsHint: 'Ziehen zum Bewegen • Rechtsklick + Ziehen für 3D-Ansicht',
  },
};
