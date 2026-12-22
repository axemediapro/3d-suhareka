import { POI, WalkingTrail, TourChapter, POICategory } from '../types';

// Strictly focused on Suhareka (Therandë) urban city area
export const SUHAREKA_CENTER: [number, number] = [20.8278, 42.3586];
export const USER_PIN_COORDS: [number, number] = [20.83294316455874, 42.363294896429124];

// Strict bounding box for the city of Suhareka + Mali te Palestra 13 Qershori
export const SUHAREKA_BOUNDS: [[number, number], [number, number]] = [
  [20.804, 42.341],
  [20.854, 42.375],
];

// Stylized urban boundary polygon around Suhareka city
export const SUHAREKA_CITY_POLYGON: [number, number][] = [
  [20.813, 42.349],
  [20.825, 42.347],
  [20.838, 42.350],
  [20.844, 42.358],
  [20.843, 42.368],
  [20.834, 42.371],
  [20.822, 42.369],
  [20.814, 42.362],
  [20.812, 42.355],
  [20.813, 42.349],
];

export const CATEGORY_COLORS: Record<POICategory, string> = {
  komuna: '#3b82f6', // Royal Blue
  policia: '#1d4ed8', // Police Indigo-Blue
  ambullanta: '#ef4444', // Medical Crimson
  shkolla: '#10b981', // Education Emerald
  kulture: '#8b5cf6', // Culture Violet
  biznes: '#f59e0b', // Business Gold/Amber
};

// All coordinates verified directly against OpenStreetMap building centers in Suhareka
export const INITIAL_POIS: POI[] = [
  // KOMUNA (exact OSM townhall: 42.3604696, 20.8295554)
  {
    id: 'komuna-suharekes',
    category: 'komuna',
    name: {
      sq: 'Komuna e Suharekës',
      en: 'Municipality of Suhareka',
      de: 'Gemeinde Suhareka (Rathaus)',
    },
    shortDesc: {
      sq: 'Qendra administrative dhe institucioni kryesor i qytetit',
      en: 'Main administrative & civic hub of Suhareka',
      de: 'Zentrales Verwaltungs- und Bürgerzentrum der Stadt',
    },
    description: {
      sq: 'Ndërtesa e Kuvendit Komunal të Suharekës gjendet në zemër të bulevardit Brigada 123. Këtu ofrohen shërbimet civile, informacioni turistik dhe drejtimi i qytetit të Therandës.',
      en: 'Located along the central Brigada 123 Boulevard, the Municipal Assembly building is the civic heart of Suhareka, offering public services and local visitor information.',
      de: 'Direkt am zentralen Boulevard Brigada 123 gelegen, bildet das Rathaus das Verwaltungszentrum von Suhareka mit Bürgerdiensten und lokaler Besucherinformation.',
    },
    address: 'Rruga Brigada 123, Suharekë 23000',
    coordinates: [20.8295554, 42.3604696],
    height: 36,
    phone: '+383 29 271 001',
    hours: {
      sq: 'Hën – Pre: 08:00 – 16:00',
      en: 'Mon – Fri: 08:00 – 16:00',
      de: 'Mo – Fr: 08:00 – 16:00',
    },
    website: 'https://kk.rks-gov.net/suhareke/',
    camera: { zoom: 17.6, pitch: 65, bearing: -20 },
  },

  // POLICIA (exact OSM police station: 42.3621704, 20.8320318)
  {
    id: 'stacioni-policor',
    category: 'policia',
    name: {
      sq: 'Stacioni Policor Suharekë',
      en: 'Suhareka Police Station',
      de: 'Polizeistation Suhareka',
    },
    shortDesc: {
      sq: 'Siguri publike dhe ndihmë 24/7 për qytetarë e turistë',
      en: '24/7 public safety & tourist assistance',
      de: 'Öffentliche Sicherheit & 24/7-Hilfe für Besucher',
    },
    description: {
      sq: 'Stacioni i Policisë së Kosovës në Suharekë ndodhet në Rrugën Brigada 123, Nr. 171. Ofron siguri të vazhdueshme dhe asistencë emergjente 24 orë në ditë (Nr. emergjent: 192).',
      en: 'The Kosovo Police Station in Suhareka is situated at 171 Rruga Brigada 123, providing round-the-clock safety and visitor assistance (Emergency: 192).',
      de: 'Die Polizeistation von Suhareka liegt an der Rruga Brigada 123, Nr. 171 und bietet rund um die Uhr Sicherheit sowie Hilfe für Touristen (Notruf: 192).',
    },
    address: 'Rruga Brigada 123, Nr. 171, Suharekë',
    coordinates: [20.8320318, 42.3621704],
    height: 32,
    phone: '192 / +383 29 271 192',
    hours: {
      sq: 'Hapur 24 orë / 7 ditë',
      en: 'Open 24/7',
      de: '24 Stunden geöffnet',
    },
    camera: { zoom: 17.6, pitch: 64, bearing: 25 },
  },

  // AMBULLANTA / QKMF (exact OSM QKMF Therandë: 42.3543634, 20.8249122)
  {
    id: 'qkmf-ambullanta',
    category: 'ambullanta',
    name: {
      sq: 'QKMF Therandë — Ambullanta Kryesore',
      en: 'Main Family Medicine Center (QKMF)',
      de: 'Hauptgesundheitszentrum & Ambulanz (QKMF)',
    },
    shortDesc: {
      sq: 'Shërbime mjekësore primare dhe urgjencë 24/7',
      en: 'Primary healthcare & 24/7 emergency clinic',
      de: 'Medizinische Grundversorgung & 24/7-Notaufnahme',
    },
    description: {
      sq: 'Qendra Kryesore e Mjekësisë Familjare (Ambullanta e Qytetit) në Rrugën e Dëshmorëve ofron kujdes mjekësor primar, laborator, pediatri dhe urgjencë 24-orëshe (Nr. emergjent: 194).',
      en: 'The Main Family Medicine Center on Rruga e Dëshmorëve serves Suhareka with primary medical care, diagnostics, and a 24-hour emergency unit (Emergency: 194).',
      de: 'Das Hauptgesundheitszentrum (Ambulanz) an der Rruga e Dëshmorëve bietet Allgemeinmedizin, Diagnostik und eine 24-Stunden-Notfallstation (Notruf: 194).',
    },
    address: 'Rruga e Dëshmorëve, Suharekë 23000',
    coordinates: [20.8249122, 42.3543634],
    height: 30,
    phone: '194 / +383 29 271 194',
    hours: {
      sq: 'Urgjenca 24/7 • Mjekësia Familjare 07:00 – 20:00',
      en: 'Emergency 24/7 • Clinic 07:00 – 20:00',
      de: 'Notfall 24/7 • Ambulanz 07:00 – 20:00',
    },
    camera: { zoom: 17.5, pitch: 62, bearing: -35 },
  },

  // SHKOLLAT (exact OSM building centers)
  {
    id: 'gjimnazi-jeta-e-re',
    category: 'shkolla',
    name: {
      sq: 'Gjimnazi "Jeta e Re"',
      en: '"Jeta e Re" High School (Gymnasium)',
      de: 'Gymnasium „Jeta e Re“',
    },
    shortDesc: {
      sq: 'Shkolla e mesme kryesore me traditë arsimore në Suharekë',
      en: 'Historic flagship high school of Suhareka',
      de: 'Traditionsreiches Gymnasium der Stadt Suhareka',
    },
    description: {
      sq: 'Gjimnazi "Jeta e Re" në Rrugën Luigj Gurakuqi është institucioni kryesor i arsimit të mesëm në Suharekë, pranë Stadiumit të Qytetit dhe QKMF-së.',
      en: 'Located on Rruga Luigj Gurakuqi right beside the City Stadium, "Jeta e Re" High School is Suhareka’s flagship secondary institution.',
      de: 'An der Rruga Luigj Gurakuqi direkt neben dem Stadtstadion gelegen, ist das Gymnasium „Jeta e Re“ die bekannteste Schule der Stadt.',
    },
    address: 'Rruga Luigj Gurakuqi, Suharekë',
    coordinates: [20.8242531, 42.3533177],
    height: 28,
    hours: {
      sq: 'Hën – Pre: 07:30 – 18:30',
      en: 'Mon – Fri: 07:30 – 18:30',
      de: 'Mo – Fr: 07:30 – 18:30',
    },
    camera: { zoom: 17.5, pitch: 62, bearing: 30 },
  },
  {
    id: 'shkolla-7-marsi',
    category: 'shkolla',
    name: {
      sq: 'SHFMU "7 Marsi"',
      en: '"7 Marsi" Primary School',
      de: 'Grundschule „7 Marsi“',
    },
    shortDesc: {
      sq: 'Shkollë fillore dhe e mesme e ulët në Suharekë',
      en: 'Primary & lower secondary school in Suhareka',
      de: 'Grund- und Mittelschule in Suhareka',
    },
    description: {
      sq: 'Shkolla Fillore dhe e Mesme e Ulët "7 Marsi" mban emrin e Ditës së Mësuesit dhe shërben qindra nxënës të qytetit të Suharekës.',
      en: 'Named after Teachers’ Day in Kosovo, "7 Marsi" Primary School serves hundreds of students from Suhareka’s neighborhoods.',
      de: 'Benannt nach dem Tag der Lehrer, betreut die Schule „7 Marsi“ hunderte Schülerinnen und Schüler aus Suhareka.',
    },
    address: 'Lagjja 7 Marsi, Suharekë',
    coordinates: [20.8188286, 42.3593866],
    height: 24,
    hours: {
      sq: 'Hën – Pre: 08:00 – 17:00',
      en: 'Mon – Fri: 08:00 – 17:00',
      de: 'Mo – Fr: 08:00 – 17:00',
    },
    camera: { zoom: 17.5, pitch: 60, bearing: -15 },
  },
  {
    id: 'shmlt-skender-luarasi',
    category: 'shkolla',
    name: {
      sq: 'SHMLT "Skënder Luarasi"',
      en: '"Skënder Luarasi" Technical High School',
      de: 'Technische Fachschule „Skënder Luarasi“',
    },
    shortDesc: {
      sq: 'Shkollë e mesme profesionale dhe teknike',
      en: 'Vocational & technical secondary school',
      de: 'Berufs- und Technikschule von Suhareka',
    },
    description: {
      sq: 'Shkolla e Mesme Teknike "Skënder Luarasi" përgatit kuadro të reja në teknologji, arkitekturë, informatikë dhe ekonomi.',
      en: 'A modern vocational campus training young talent in technology, architecture, computer science, and economics.',
      de: 'Ein modernes Berufsbildungszentrum für junge Talente in Technik, Architektur, Informatik und Wirtschaft.',
    },
    address: 'Suharekë 23000',
    coordinates: [20.8245994, 42.3618853],
    height: 26,
    hours: {
      sq: 'Hën – Pre: 08:00 – 17:30',
      en: 'Mon – Fri: 08:00 – 17:30',
      de: 'Mo – Fr: 08:00 – 17:30',
    },
    camera: { zoom: 17.4, pitch: 60, bearing: 40 },
  },

  // KULTURE & QENDRA (exact OSM coordinates + user's pin)
  {
    id: 'bulevardi-brigada-123',
    category: 'kulture',
    name: {
      sq: 'Bulevardi Brigada 123',
      en: 'Brigada 123 Boulevard',
      de: 'Boulevard Brigada 123',
    },
    shortDesc: {
      sq: 'Shëtitorja kryesore e qytetit me kafene dhe arkitekturë moderne',
      en: 'Suhareka’s vibrant main boulevard, cafes & promenade',
      de: 'Lebendiger Hauptboulevard mit Cafés und Promenade',
    },
    description: {
      sq: 'Arteria kryesore e jetës urbane në Suharekë — rruga e rregulluar me gjelbërim, ndriçim modern, kafene të gjalla dhe dyqane lokale ku qytetarët dhe turistët shëtisin çdo mbrëmje.',
      en: 'The lively spine of urban life in Suhareka—lined with greenery, modern lighting, bustling cafes, and local shops where locals and tourists stroll every evening.',
      de: 'Das lebendige Herz des Stadtlebens in Suhareka — gesäumt von Grünanlagen, modernen Fassaden, Cafés und Geschäften für den abendlichen Bummel.',
    },
    address: 'Rruga Brigada 123, Suharekë 23000',
    coordinates: [20.83294316455874, 42.363294896429124],
    height: 30,
    hours: {
      sq: 'E hapur 24/7 (Më e gjallë 09:00 – 23:00)',
      en: 'Open 24/7 (Most vibrant 09:00 – 23:00)',
      de: 'Rund um die Uhr zugänglich (Lebhaft 09:00 – 23:00)',
    },
    camera: { zoom: 17.6, pitch: 66, bearing: -128 },
  },
  {
    id: 'xhamia-e-madhe',
    category: 'kulture',
    name: {
      sq: 'Xhamia e Bardhë (Xhamia e Madhe)',
      en: 'The Great White Mosque of Suhareka',
      de: 'Große Weiße Moschee von Suhareka',
    },
    shortDesc: {
      sq: 'Monument ikonik me kupola dhe arkitekturë elegante në qendër',
      en: 'Iconic domed architectural landmark in downtown',
      de: 'Ikonisches Bauwerk mit Kuppeln im Stadtzentrum',
    },
    description: {
      sq: 'Me kupolat e saj karakteristike dhe minaren e lartë, Xhamia e Bardhë është një nga simbolet më të njohura vizuale të siluetës 3D të Suharekës.',
      en: 'With its graceful silver-grey domes and slender minaret, the White Mosque is one of the most recognizable landmarks on Suhareka’s skyline.',
      de: 'Mit ihren markanten Kuppeln und dem schlanken Minarett gehört die Weiße Moschee zu den bekanntesten Wahrzeichen der Skyline von Suhareka.',
    },
    address: 'Pranë Rrugës Brigada 123, Qendër',
    coordinates: [20.8268304, 42.3590078],
    height: 38,
    camera: { zoom: 17.7, pitch: 65, bearing: 15 },
  },
  {
    id: 'parku-i-qytetit',
    category: 'kulture',
    name: {
      sq: 'Parku i Qytetit të Suharekës',
      en: 'Suhareka City Park',
      de: 'Stadtpark Suhareka',
    },
    shortDesc: {
      sq: 'Oazë e gjelbër në zemër të qytetit për shëtitje dhe pushim',
      en: 'Green urban oasis in the heart of town for walks & relaxation',
      de: 'Grüne Oase im Stadtzentrum zum Spazieren und Entspannen',
    },
    description: {
      sq: 'Parku i Qytetit lidh qendrën historike me zonën kulturore, duke ofruar hapësira të gjelbra, shtigje për ecje dhe ambiente relaksuese për familje dhe turistë.',
      en: 'City Park links downtown with the cultural quarter, offering shaded walkways, benches, and peaceful green space for families and visitors.',
      de: 'Der Stadtpark verbindet das Zentrum mit dem Kulturviertel und bietet schattige Wege und ruhige Grünflächen für Familien und Besucher.',
    },
    address: 'Qendër, Suharekë 23000',
    coordinates: [20.8262058, 42.3573376],
    height: 18,
    hours: {
      sq: 'E hapur 24/7',
      en: 'Open 24/7',
      de: '24/7 geöffnet',
    },
    camera: { zoom: 17.4, pitch: 62, bearing: -25 },
  },
  {
    id: 'shtepia-e-kultures',
    category: 'kulture',
    name: {
      sq: 'Shtëpia e Kulturës "Ukë Bytyçi"',
      en: '"Ukë Bytyçi" Cultural Center',
      de: 'Kulturhaus „Ukë Bytyçi“',
    },
    shortDesc: {
      sq: 'Ngjarje kulturore, koncerte, teatër & ekspozita arti',
      en: 'Cultural events, concerts, theater & art exhibitions',
      de: 'Kulturveranstaltungen, Konzerte, Theater & Ausstellungen',
    },
    description: {
      sq: 'Qendra kulturore e Therandës në Rrugën Brigada 123 ku organizohen koncerte, shfaqje teatrale, ekspozita arti dhe festivale tradicionale.',
      en: 'Suhareka’s cultural venue on Brigada 123 hosting concerts, theater performances, art exhibitions, and traditional festivals.',
      de: 'Das kulturelle Zentrum an der Brigada 123 für Konzerte, Theater, Kunstausstellungen und traditionelle Feste.',
    },
    address: 'Rruga Brigada 123, Suharekë',
    coordinates: [20.8217788, 42.3548254],
    height: 28,
    hours: {
      sq: '08:00 – 21:00',
      en: '08:00 – 21:00',
      de: '08:00 – 21:00',
    },
    camera: { zoom: 17.5, pitch: 62, bearing: -35 },
  },
  {
    id: 'stadiumi-qytetit',
    category: 'kulture',
    name: {
      sq: 'Stadiumi i Qytetit (FC Ballkani)',
      en: 'Suhareka City Stadium (FC Ballkani)',
      de: 'Stadtstadion Suhareka (FC Ballkani)',
    },
    shortDesc: {
      sq: 'Shtëpia e kampionëve FC Ballkani në Rrugën 13 Qershori',
      en: 'Home of Kosovo champions FC Ballkani on 13 Qershori St.',
      de: 'Heimstadion des Meisters FC Ballkani',
    },
    description: {
      sq: 'Stadiumi i qytetit në Rrugën 13 Qershori është shtëpia e klubit të famshëm FC Ballkani — kampion i shumëfishtë i Kosovës dhe krenari sportive e Suharekës.',
      en: 'The iconic home ground of FC Ballkani, multi-time Kosovo football champions and a proud symbol of Suhareka’s sporting spirit.',
      de: 'Das Heimstadion des mehrfachen kosovarischen Meisters FC Ballkani und sportlicher Stolz der Stadt Suhareka.',
    },
    address: 'Rruga 13 Qershori, Suharekë',
    coordinates: [20.822509, 42.3532856],
    height: 24,
    camera: { zoom: 17.1, pitch: 60, bearing: -40 },
  },
  {
    id: 'palestra-13-qershori',
    category: 'kulture',
    name: {
      sq: 'Palestra Sportive "13 Qershori"',
      en: '"13 Qershori" Sports Hall',
      de: 'Sporthalle „13 Qershori“',
    },
    shortDesc: {
      sq: 'Salla e sporteve & pika nisëse për Malin "Shtigjet e Ecjes"',
      en: 'Indoor sports arena & trailhead for "Shtigjet e Ecjes" hill',
      de: 'Sporthalle & Startpunkt für den Hügel „Shtigjet e Ecjes“',
    },
    description: {
      sq: 'Palestra e Sporteve "13 Qershori" është shtëpia e KB Golden Eagle Ylli dhe pika kryesore prej ku nisin shtigjet panoramike të ecjes në malin e gjelbër mbi Suharekë.',
      en: 'Home arena of KB Golden Eagle Ylli basketball club and the main trailhead leading directly up to the scenic "Shtigjet e Ecjes" hill overlooking Suhareka.',
      de: 'Heimarena des Basketballclubs KB Golden Eagle Ylli und Hauptstartpunkt für die beliebten Wanderwege („Shtigjet e Ecjes“) auf dem grünen Hügel über Suhareka.',
    },
    address: 'Rruga 13 Qershori, Suharekë',
    coordinates: [20.824943, 42.352626],
    height: 28,
    camera: { zoom: 17.2, pitch: 64, bearing: 145 },
  },

  // BIZNESE (exact OSM locations in Suhareka)
  {
    id: 'biz-suare-restaurant',
    category: 'biznes',
    subcategory: 'restaurant',
    name: {
      sq: 'Suare Restaurant',
      en: 'Suare Restaurant',
      de: 'Suare Restaurant',
    },
    shortDesc: {
      sq: 'Restorant i njohur pikërisht në qendër të Brigada 123',
      en: 'Popular central dining right on Brigada 123',
      de: 'Beliebtes Restaurant direkt an der Brigada 123',
    },
    description: {
      sq: 'Restorant modern në zemër të bulevardit Brigada 123 (pranë Komunës), i njohur për ushqimin cilësor, specialitetet tradicionale dhe ambientin e ngrohtë.',
      en: 'A popular restaurant right on Brigada 123 near the Municipality, known for quality dining, traditional specialties, and a welcoming atmosphere.',
      de: 'Ein modernes Restaurant direkt am Boulevard Brigada 123 nahe dem Rathaus, bekannt für erstklassige Küche und herzliche Atmosphäre.',
    },
    address: 'Rruga Brigada 123, Suharekë',
    coordinates: [20.8283519, 42.360025],
    height: 24,
    hours: {
      sq: 'Çdo ditë: 08:00 – 23:30',
      en: 'Daily: 08:00 – 23:30',
      de: 'Täglich: 08:00 – 23:30',
    },
    rating: 4.8,
    camera: { zoom: 17.7, pitch: 65, bearing: 215 },
  },
  {
    id: 'biz-restaurant-rozafa',
    category: 'biznes',
    subcategory: 'hotel',
    name: {
      sq: 'Hotel & Restaurant Rozafa',
      en: 'Hotel & Restaurant Rozafa',
      de: 'Hotel & Restaurant Rozafa',
    },
    shortDesc: {
      sq: 'Hotel & restorant tradicional pranë Shtëpisë së Kulturës',
      en: 'Welcoming central hotel & restaurant near Cultural Center',
      de: 'Zentrales Hotel & Restaurant nahe dem Kulturhaus',
    },
    description: {
      sq: 'Pozicion ideal pranë Shtëpisë së Kulturës dhe Stadiumit të Qytetit, me dhoma komode, kuzhinë të pasur vendore dhe qasje të shpejtë në shtigjet e ecjes.',
      en: 'Ideally located right beside the Cultural Center and Stadium, offering comfortable rooms, local cuisine, and easy walking access across town.',
      de: 'Ideal neben dem Kulturhaus und Stadion gelegen, mit gemütlichen Zimmern, lokaler Küche und direktem Zugang zu allen Spazierwegen.',
    },
    address: 'Pranë Rrugës Brigada 123, Suharekë',
    coordinates: [20.8212133, 42.3542626],
    height: 28,
    phone: '+383 44 271 800',
    hours: {
      sq: 'Hapur 24/7 (Restoranti 07:00 – 23:00)',
      en: 'Open 24/7 (Restaurant 07:00 – 23:00)',
      de: '24/7 geöffnet (Restaurant 07:00 – 23:00)',
    },
    rating: 4.7,
    camera: { zoom: 17.5, pitch: 63, bearing: -25 },
  },
  {
    id: 'biz-restaurant-te-mali',
    category: 'biznes',
    subcategory: 'restaurant',
    name: {
      sq: 'Restaurant Te Mali',
      en: 'Restaurant Te Mali',
      de: 'Restaurant Te Mali',
    },
    shortDesc: {
      sq: 'Kuzhinë tradicionale e skarës dhe ambient familjar',
      en: 'Traditional Balkan grill & family dining in south Suhareka',
      de: 'Traditionelle Grillküche & Familienrestaurant',
    },
    description: {
      sq: 'Restorant i dashur vendor në zonën jugore të Suharekës me mish në skarë, pjata tradicionale dhe mikpritje karakteristike të Therandës.',
      en: 'A favorite local eatery in southern Suhareka serving traditional grilled dishes and warm Kosovan hospitality.',
      de: 'Ein beliebtes lokales Restaurant im Süden Suharekas mit Grillspezialitäten und herzlicher Gastfreundschaft.',
    },
    address: 'Zona Jugore, Suharekë 23000',
    coordinates: [20.8248571, 42.3510083],
    height: 22,
    hours: {
      sq: 'Çdo ditë: 08:00 – 23:00',
      en: 'Daily: 08:00 – 23:00',
      de: 'Täglich: 08:00 – 23:00',
    },
    rating: 4.8,
    camera: { zoom: 17.6, pitch: 64, bearing: 20 },
  },
];

// Walking trails aligned to Suhareka's exact real landmarks & streets
export const WALKING_TRAILS: WalkingTrail[] = [
  {
    id: 'trail-mali-13-qershori',
    name: {
      sq: 'Shtigjet e Ecjes — Mali te Palestra 13 Qershori',
      en: 'Shtigjet e Ecjes — Hill at 13 Qershori Sports Hall',
      de: 'Shtigjet e Ecjes — Hügel an der Sporthalle 13 Qershori',
    },
    subtitle: {
      sq: 'Shtegu kryesor natyror & panoramik mbi qytetin e Suharekës',
      en: 'Suhareka’s iconic green hill walking & jogging trails',
      de: 'Der bekannteste Natur- und Panoramawanderweg über Suhareka',
    },
    description: {
      sq: 'Mali i gjelbër mu prapa Palestrës "13 Qershori" i njohur si "Shtigjet e Ecjes" — vendi më i dashur i qytetarëve dhe vizitorëve për ecje, vrapim në natyrë, ajër të pastër dhe pamje panoramike 360° mbi Suharekën.',
      en: 'The beloved green hill right behind "13 Qershori" Sports Hall, locally known as "Shtigjet e Ecjes" — ideal for scenic hikes, morning jogs, fresh air, and panoramic views over Suhareka.',
      de: 'Der beliebte grüne Hügel direkt hinter der Sporthalle „13 Qershori“, bekannt als „Shtigjet e Ecjes“ — ideal zum Wandern, Joggen und für Panoramablicke über die ganze Stadt.',
    },
    distanceKm: 2.3,
    durationMin: 30,
    difficulty: 'moderate',
    color: '#22c55e',
    coordinates: [
      [20.82494, 42.35263],
      [20.8256, 42.3516],
      [20.8266, 42.3507],
      [20.8281, 42.3498],
      [20.8297, 42.3492],
      [20.8312, 42.3501],
      [20.8304, 42.3515],
      [20.8285, 42.3522],
      [20.8265, 42.3524],
      [20.82494, 42.35263],
    ],
    highlights: [
      { sq: 'Palestra "13 Qershori"', en: '"13 Qershori" Sports Hall', de: 'Sporthalle „13 Qershori“' },
      { sq: 'Pamja Panoramike e Qytetit', en: 'Panoramic City View', de: 'Panoramablick auf die Stadt' },
      { sq: 'Restaurant Te Mali', en: 'Restaurant Te Mali', de: 'Restaurant Te Mali' },
    ],
    camera: { center: [20.8278, 42.3512], zoom: 16.0, pitch: 64, bearing: 145 },
  },
  {
    id: 'trail-brigada-promenade',
    name: {
      sq: 'Shëtitorja Bulevardi Brigada 123',
      en: 'Brigada 123 Boulevard Promenade',
      de: 'Boulevard Brigada 123 Promenade',
    },
    subtitle: {
      sq: 'Nga Shtëpia e Kulturës & Xhamia deri te Policia & Qendra',
      en: 'From Cultural Center & Mosque along the main boulevard',
      de: 'Vom Kulturhaus & der Moschee entlang des Hauptboulevards',
    },
    description: {
      sq: 'Shëtitje e gjallë përgjatë bulevardit kryesor Brigada 123: nga Shtëpia e Kulturës "Ukë Bytyçi", pranë Xhamisë së Bardhë, Suare Restaurant, Komunës së Suharekës dhe Stacionit Policor.',
      en: 'Suhareka’s signature boulevard walk connecting the Cultural Center, Great White Mosque, Suare Restaurant, Municipality, and Police Station.',
      de: 'Der beliebteste Boulevard-Spaziergang vom Kulturhaus vorbei an der Weißen Moschee, Suare Restaurant, Rathaus und Polizei.',
    },
    distanceKm: 1.7,
    durationMin: 22,
    difficulty: 'easy',
    color: '#06b6d4',
    coordinates: [
      [20.82178, 42.35483],
      [20.8241, 42.3568],
      [20.82683, 42.35901],
      [20.82835, 42.36003],
      [20.82956, 42.36047],
      [20.83203, 42.36217],
      [20.83294, 42.36329],
    ],
    highlights: [
      { sq: 'Shtëpia e Kulturës', en: 'Cultural Center', de: 'Kulturhaus' },
      { sq: 'Xhamia e Bardhë', en: 'White Mosque', de: 'Weiße Moschee' },
      { sq: 'Komuna e Suharekës', en: 'Municipality', de: 'Rathaus' },
    ],
    camera: { center: [20.8282, 42.3596], zoom: 15.8, pitch: 62, bearing: -30 },
  },
  {
    id: 'trail-heritage-loop',
    name: {
      sq: 'Shtegu i Parkut & Qendrës',
      en: 'City Park & Civic Heritage Loop',
      de: 'Stadtpark & Zentrum-Rundweg',
    },
    subtitle: {
      sq: 'Unazë këmbësore: Komuna, Xhamia e Bardhë & Parku i Qytetit',
      en: 'Circular walk: Municipality, White Mosque & City Park',
      de: 'Rundweg: Rathaus, Weiße Moschee & Stadtpark',
    },
    description: {
      sq: 'Një unazë e qetë për turistët që lidh Komunën, Xhaminë e Bardhë, Parkun e Qytetit dhe shkollën teknike "Skënder Luarasi".',
      en: 'A scenic central loop connecting the Municipality, White Mosque, City Park, and "Skënder Luarasi" campus.',
      de: 'Ein entspannter Rundweg zwischen Rathaus, Weißer Moschee, Stadtpark und dem Schulcampus.',
    },
    distanceKm: 1.9,
    durationMin: 25,
    difficulty: 'easy',
    color: '#a855f7',
    coordinates: [
      [20.82956, 42.36047],
      [20.82683, 42.35901],
      [20.82621, 42.35734],
      [20.8245, 42.3596],
      [20.8246, 42.36189],
      [20.8276, 42.3622],
      [20.82956, 42.36047],
    ],
    highlights: [
      { sq: 'Parku i Qytetit', en: 'City Park', de: 'Stadtpark' },
      { sq: 'Xhamia e Bardhë', en: 'White Mosque', de: 'Weiße Moschee' },
      { sq: 'Komuna', en: 'Municipality', de: 'Rathaus' },
    ],
    camera: { center: [20.827, 42.3598], zoom: 16.0, pitch: 60, bearing: 18 },
  },
  {
    id: 'trail-youth-stadium',
    name: {
      sq: 'Shtegu i Rinisë, Shkollave & Stadiumit',
      en: 'Youth, Schools & Stadium Active Trail',
      de: 'Jugend-, Schul- & Stadion-Route',
    },
    subtitle: {
      sq: 'Nga Parku i Qytetit te QKMF, Gjimnazi & Stadiumi FC Ballkani',
      en: 'From City Park to QKMF, High School & FC Ballkani Stadium',
      de: 'Vom Stadtpark über Klinik & Gymnasium zum FC Ballkani Stadion',
    },
    description: {
      sq: 'Rrugëtim aktiv që lidh Parkun e Qytetit me Ambullantën Kryesore (QKMF), Gjimnazin "Jeta e Re", Stadiumin e Qytetit dhe Hotel Rozafa.',
      en: 'An energetic route connecting City Park, QKMF Health Center, "Jeta e Re" High School, City Stadium, and Hotel Rozafa.',
      de: 'Eine aktive Strecke vom Stadtpark über das Gesundheitszentrum, das Gymnasium „Jeta e Re“ bis zum Stadtstadion.',
    },
    distanceKm: 1.8,
    durationMin: 22,
    difficulty: 'moderate',
    color: '#10b981',
    coordinates: [
      [20.82621, 42.35734],
      [20.82491, 42.35436],
      [20.82425, 42.35332],
      [20.82251, 42.35329],
      [20.82121, 42.35426],
      [20.82178, 42.35483],
    ],
    highlights: [
      { sq: 'QKMF / Ambullanta', en: 'Health Center', de: 'Gesundheitszentrum' },
      { sq: 'Gjimnazi "Jeta e Re"', en: '"Jeta e Re" High School', de: 'Gymnasium „Jeta e Re“' },
      { sq: 'Stadiumi i Qytetit', en: 'City Stadium', de: 'Stadtstadion' },
    ],
    camera: { center: [20.8235, 42.3546], zoom: 16.2, pitch: 62, bearing: -35 },
  },
  {
    id: 'trail-west-schools',
    name: {
      sq: 'Shtegu Perëndimor "7 Marsi"',
      en: 'Western Neighborhood & "7 Marsi" Walk',
      de: 'West-Spaziergang „7 Marsi“',
    },
    subtitle: {
      sq: 'Shëtitje e qetë nëpër lagjet perëndimore të Suharekës',
      en: 'Quiet residential walk through western Suhareka',
      de: 'Ruhiger Spaziergang durch die westlichen Viertel',
    },
    description: {
      sq: 'Shteg i qetë lagjesh që lidh SHFMU "7 Marsi" me Shtëpinë e Kulturës dhe shkollën teknike "Skënder Luarasi".',
      en: 'A calm neighborhood walk linking "7 Marsi" Primary School with the Cultural Center and "Skënder Luarasi" Technical School.',
      de: 'Ein ruhiger Viertel-Weg zwischen der Grundschule „7 Marsi“, dem Kulturhaus und der Fachschule „Skënder Luarasi“.',
    },
    distanceKm: 2.0,
    durationMin: 26,
    difficulty: 'easy',
    color: '#f59e0b',
    coordinates: [
      [20.8246, 42.36189],
      [20.8215, 42.3608],
      [20.81883, 42.35939],
      [20.8201, 42.3568],
      [20.82178, 42.35483],
    ],
    highlights: [
      { sq: 'SHMLT "Skënder Luarasi"', en: '"Skënder Luarasi" School', de: 'Fachschule „Skënder Luarasi“' },
      { sq: 'SHFMU "7 Marsi"', en: '"7 Marsi" School', de: 'Grundschule „7 Marsi“' },
      { sq: 'Shtëpia e Kulturës', en: 'Cultural Center', de: 'Kulturhaus' },
    ],
    camera: { center: [20.8215, 42.3586], zoom: 15.9, pitch: 58, bearing: 25 },
  },
];

export const TOUR_CHAPTERS: TourChapter[] = [
  {
    id: 'welcome',
    badge: {
      sq: 'Mirë se vini në Therandë',
      en: 'Welcome to Therandë',
      de: 'Willkommen in Therandë',
    },
    title: {
      sq: 'Zbulo Suharekën në 3D',
      en: 'Discover Suhareka in 3D',
      de: 'Entdecke Suhareka in 3D',
    },
    subtitle: {
      sq: 'Qyteti i mikpritjes, verës dhe rinisë në zemër të Kosovës',
      en: 'The city of hospitality, vineyards & vibrant youth in Kosovo',
      de: 'Die Stadt der Gastfreundschaft, des Weins und der Jugend im Kosovo',
    },
    description: {
      sq: 'Bëj scroll poshtë për të fluturuar lirshëm mbi ndërtesat 3D të Suharekës. Zbulo institucionet kryesore, shtigjet më të bukura të ecjes, shkollat dhe bizneset lokale.',
      en: 'Scroll smoothly to fly over the 3D skyline of Suhareka. Explore key civic institutions, scenic walking trails, schools, and authentic local businesses.',
      de: 'Scrollen Sie sanft nach unten, um über die 3D-Skyline von Suhareka zu fliegen. Entdecken Sie Rathaus, Wanderwege, Schulen und lokale Geschäfte.',
    },
    stats: [
      { label: { sq: 'Kodi Postar', en: 'Postal Code', de: 'Postleitzahl' }, value: '23000' },
      { label: { sq: 'Lartësia', en: 'Elevation', de: 'Höhe' }, value: '390m' },
      { label: { sq: 'Shtigje Ecje', en: 'Walking Trails', de: 'Wanderwege' }, value: '4' },
    ],
    camera: { center: [20.8278, 42.3586], zoom: 15.1, pitch: 60, bearing: -25 },
    focusCategory: 'all',
  },
  {
    id: 'brigada-123',
    badge: {
      sq: 'Qendra e Qytetit',
      en: 'City Center',
      de: 'Stadtzentrum',
    },
    title: {
      sq: 'Bulevardi Brigada 123',
      en: 'Brigada 123 Boulevard',
      de: 'Boulevard Brigada 123',
    },
    subtitle: {
      sq: 'Pulsi modern dhe arkitektura e Suharekës',
      en: 'The modern urban pulse of Suhareka',
      de: 'Der moderne Puls der Stadt Suhareka',
    },
    description: {
      sq: 'Kjo është arteria kryesore e qytetit — me kafene të gjalla, tarraca me diell, dyqane moderne dhe pamje kah Xhamia e Bardhë. Pika perfekte për të nisur eksplorimin tuaj.',
      en: 'Suhareka’s vibrant main street—lined with sunny cafe terraces, modern architecture, local boutiques, and views toward the Great White Mosque.',
      de: 'Die lebendige Hauptstraße Suharekas mit sonnigen Café-Terrassen, moderner Architektur, Boutiquen und Blick auf die Große Weiße Moschee.',
    },
    camera: { center: [20.832943, 42.363295], zoom: 17.2, pitch: 66, bearing: -125 },
    focusCategory: 'kulture',
    focusPoiId: 'bulevardi-brigada-123',
  },
  {
    id: 'komuna',
    badge: {
      sq: 'Institucionet',
      en: 'Civic Hub',
      de: 'Verwaltung',
    },
    title: {
      sq: 'Komuna e Suharekës',
      en: 'Municipality of Suhareka',
      de: 'Gemeinde & Rathaus',
    },
    subtitle: {
      sq: 'Zemra administrative dhe kulturore e qytetit',
      en: 'The administrative & cultural heart of town',
      de: 'Das administrative und kulturelle Zentrum',
    },
    description: {
      sq: 'Pikërisht në Rrugën Brigada 123, pranë Xhamisë së Bardhë dhe Parkut të Qytetit, Komuna e Suharekës shërben qytetarët dhe mirëpret vizitorët gjatë gjithë vitit.',
      en: 'Situated right on Brigada 123 near the White Mosque and City Park, the Municipality welcomes visitors and coordinates civic life year-round.',
      de: 'Direkt an der Brigada 123 nahe der Weißen Moschee und dem Stadtpark gelegen, koordiniert das Rathaus Feste und Bürgerdienste.',
    },
    camera: { center: [20.829555, 42.36047], zoom: 17.3, pitch: 65, bearing: -15 },
    focusCategory: 'komuna',
    focusPoiId: 'komuna-suharekes',
  },
  {
    id: 'safety-health',
    badge: {
      sq: 'Siguria & Shëndeti',
      en: 'Safety & Healthcare',
      de: 'Sicherheit & Gesundheit',
    },
    title: {
      sq: 'Policia & Ambullanta (QKMF)',
      en: 'Police Station & Health Clinic',
      de: 'Polizei & Hauptambulanz (QKMF)',
    },
    subtitle: {
      sq: 'Shërbime emergjente 24/7 për një qëndrim të sigurt',
      en: '24/7 emergency & medical services for peace of mind',
      de: '24/7-Notdienste für einen sicheren Aufenthalt',
    },
    description: {
      sq: 'Stacioni Policor në Rrugën Brigada 123 (tel: 192) dhe Ambullanta Kryesore QKMF Therandë në Rrugën e Dëshmorëve (tel: 194) ofrojnë asistencë të shpejtë 24 orë në ditë.',
      en: 'The Kosovo Police Station on Brigada 123 (192) and QKMF Main Family Medicine Center on Rruga e Dëshmorëve (194) operate 24/7.',
      de: 'Die Polizeistation an der Brigada 123 (192) und das Gesundheitszentrum QKMF an der Rruga e Dëshmorëve (194) stehen rund um die Uhr bereit.',
    },
    stats: [
      { label: { sq: 'Policia', en: 'Police', de: 'Polizei' }, value: '192' },
      { label: { sq: 'Urgjenca', en: 'Ambulance', de: 'Notarzt' }, value: '194' },
    ],
    camera: { center: [20.824912, 42.354363], zoom: 16.8, pitch: 62, bearing: 25 },
    focusCategory: 'ambullanta',
    focusPoiId: 'qkmf-ambullanta',
  },
  {
    id: 'schools',
    badge: {
      sq: 'Arsimi & Rinia',
      en: 'Education & Youth',
      de: 'Bildung & Jugend',
    },
    title: {
      sq: 'Shkollat & Stadiumi',
      en: 'Schools & City Stadium',
      de: 'Schulen & Stadtstadion',
    },
    subtitle: {
      sq: 'Energjia e gjeneratave të reja dhe kampionëve të sportit',
      en: 'Home to vibrant campuses and football champions FC Ballkani',
      de: 'Bildungscampus und Heimat des Meisters FC Ballkani',
    },
    description: {
      sq: 'Zbuloni Gjimnazin "Jeta e Re" pranë Stadiumit të FC Ballkanit, shkollën fillore "7 Marsi" dhe shkollën e mesme teknike "Skënder Luarasi".',
      en: 'Explore "Jeta e Re" High School right next to FC Ballkani’s City Stadium, "7 Marsi" Primary, and "Skënder Luarasi" Technical School.',
      de: 'Entdecken Sie das Gymnasium „Jeta e Re“ neben dem Stadtstadion, die Grundschule „7 Marsi“ und die Fachschule „Skënder Luarasi“.',
    },
    camera: { center: [20.8234, 42.3536], zoom: 16.5, pitch: 62, bearing: -35 },
    focusCategory: 'shkolla',
    focusPoiId: 'gjimnazi-jeta-e-re',
  },
  {
    id: 'walking-trails',
    badge: {
      sq: 'Natyrë & Rekreacion',
      en: 'Explore on Foot',
      de: 'Zu Fuß entdecken',
    },
    title: {
      sq: 'Shtigjet e Ecjes — Mali te Palestra 13 Qershori',
      en: 'Shtigjet e Ecjes — 13 Qershori Hill Trails',
      de: 'Shtigjet e Ecjes — Hügel an der 13 Qershori Halle',
    },
    subtitle: {
      sq: 'Mali i gjelbër mbi Suharekë dhe 4 shtigjet kryesore të qytetit',
      en: 'The iconic green hill by 13 Qershori Sports Hall & urban trails',
      de: 'Der grüne Hügel an der Sporthalle 13 Qershori & Stadtwege',
    },
    description: {
      sq: 'Ndiq shtigjet e ndriçuara në pamjen Satelit 3D! Nga mali i famshëm "Shtigjet e Ecjes" prapa Palestrës "13 Qershori" me pamje panoramike mbi qytet, deri te shëtitorja e Bulevardit Brigada 123 dhe Parku i Qytetit.',
      en: 'Follow glowing paths in 3D Satellite view—starting from the famous "Shtigjet e Ecjes" hill right beside "13 Qershori" Sports Hall to Brigada 123 Boulevard and City Park.',
      de: 'Folgen Sie den leuchtenden Wegen in der 3D-Satellitenansicht — vom Hügel „Shtigjet e Ecjes“ an der Sporthalle 13 Qershori bis zum Boulevard Brigada 123.',
    },
    camera: { center: [20.8276, 42.3515], zoom: 15.9, pitch: 64, bearing: 145 },
    focusCategory: 'trails',
    focusTrailId: 'trail-mali-13-qershori',
  },
  {
    id: 'businesses',
    badge: {
      sq: 'Gastronomi & Mikpritje',
      en: 'Gastronomy & Stays',
      de: 'Gastronomie & Hotels',
    },
    title: {
      sq: 'Bizneset Lokale & Regjistrimi',
      en: 'Local Businesses & Registration',
      de: 'Lokale Geschäfte & Eintragung',
    },
    subtitle: {
      sq: 'Shijo restorantet, hotelet, kafenetë — ose regjistro biznesin tënd!',
      en: 'Enjoy top restaurants, hotels & cafes — or pin your own business!',
      de: 'Genießen Sie Restaurants, Hotels & Cafés — oder tragen Sie Ihr Geschäft ein!',
    },
    description: {
      sq: 'Suhareka shquhet për mikpritje të ngrohtë, restorante dhe kafene moderne. Keni një biznes në Suharekë? Klikoni më poshtë për ta regjistruar direkt në hartën 3D!',
      en: 'Suhareka is famous for warm hospitality, restaurants, and lively cafes. Own a business in Suhareka? Pin it directly onto the 3D tourist map in seconds!',
      de: 'Suhareka ist bekannt für herzliche Gastfreundschaft, Restaurants und Cafés. Sie haben ein Geschäft in Suhareka? Tragen Sie es direkt auf der 3D-Karte ein!',
    },
    camera: { center: [20.8264, 42.3578], zoom: 16.0, pitch: 63, bearing: 150 },
    focusCategory: 'biznes',
    ctaType: 'register-business',
  },
];
