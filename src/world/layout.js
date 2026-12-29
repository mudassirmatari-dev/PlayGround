// Shared world layout. Nova City is a 5x5 block grid with two-lane streets.
export const BLOCKS = [-88, -44, 0, 44, 88];
export const ROADS = [-110, -66, -22, 22, 66, 110];
export const BLOCK_SIZE = 34;
export const LOT_SIZE = 28;
export const SIDEWALK = 3;
export const ROAD_HALF = 5;
export const WORLD = {
  minX: -113.5, maxX: 130.4, minZ: -113.5, maxZ: 113.5,
  beachMinX: 115, beachMaxX: 134, seaX: 131.5,
};
export const BLOCK_HEIGHT = 0.16;
export const SIDEWALK_H = 0.16;

// Interiors live in their own quiet corner of the scene so entering a door is a
// simple, fast transition with no streaming hitch.
export const HOME_ORIGIN = { x: 0, y: 0.3, z: -600 };
export const CAFE_ORIGIN = { x: 80, y: 0.3, z: -600 };
export const HOME_BOUNDS = { minX: -8, maxX: 8, minZ: -5.5, maxZ: 5.5, wallH: 3.15 };
export const CAFE_BOUNDS = { minX: -6, maxX: 6, minZ: -4.5, maxZ: 4.5, wallH: 3.0 };

export const HOME_SPAWN = { area: 'home', x: 0.5, z: 4.2 };
export const HOME_EXIT = { area: 'home', x: 0.5, z: 4.9 };
export const CAFE_SPAWN = { area: 'cafe', x: 0, z: 3.5 };
export const CAFE_EXIT = { area: 'cafe', x: 0, z: 4.1 };

export const HOME_INTERACTIVES = {
  photo: { area: 'home', x: -7.2, z: 2.9, y: 1.15, label: 'Old family photograph' },
  docs: { area: 'home', x: -6.95, z: -2.4, y: 1.0, label: 'Father’s documents' },
  recording: { area: 'home', x: -3.8, z: 0.48, y: 1.02, label: 'Old tape recorder' },
};

export const CAFE_INTERACTIVES = {
  counter: { area: 'cafe', x: -1.6, z: -2.55, y: 1.05, label: 'Order a coffee' },
};

// Named points of interest. Ground points are safe standing spots (sidewalk or yard).
export const POINTS = {
  HOME: { x: -51, z: 50.75, label: 'Khan Family Home' },
  HOME_DOOR: { x: -51, z: 49.0, label: 'Family Home' },
  HOME_CAR: { x: -46.6, z: 52.2 },
  GARAGE: { x: -43.4, z: 9.4, label: 'Khan Motors' },
  DANIEL: { x: -39.2, z: 10.5, label: 'Daniel' },
  GARAGE_BENCH: { x: -42.2, z: -10.35, label: 'Repair bench' },
  GARAGE_TOOL1: { x: -52.2, z: -8.2, label: 'Torque wrench' },
  GARAGE_TOOL2: { x: -38.2, z: -6.0, label: 'Diagnostic scanner' },
  GARAGE_TOOL3: { x: -37.1, z: 1.2, label: 'Impact driver' },
  GARAGE_BAY: { x: -46.5, z: 8.6, label: 'Khan Motors bay' },
  CAFE: { x: -6, z: -1.9, label: 'Café Nova' },
  PARK: { x: 2.8, z: 5.2, label: 'Nova Park' },
  DANIEL_HOME: { x: 7, z: 58.8, label: 'Daniel’s House' },

  MERIDIAN_FIN: { x: -88, z: -72.6, label: 'Meridian Financial' },
  GRAND_HOTEL: { x: -44, z: -72.6, label: 'Nova Grand Hotel' },
  MORENO_TOWER: { x: 0, z: -72.6, label: 'Moreno Tower' },
  HARBOR_ONE: { x: 44, z: -72.6, label: 'Harbor One' },
  SKYLINE_RES: { x: 88, z: -72.6, label: 'Skyline Residences' },
  HOSPITAL: { x: -88, z: -28.6, label: 'Nova General Hospital' },
  POLICE_HQ: { x: -44, z: -28.6, label: 'Nova City Police' },
  METRO_BIZ: { x: 0, z: -28.6, label: 'Metro Business Center' },
  CITY_HALL: { x: 44, z: -28.6, label: 'Nova City Hall' },
  MERIDIAN_LOFTS: { x: 88, z: -28.6, label: 'Meridian Lofts' },
  LOGISTICS: { x: -88, z: 15.4, label: 'Harbor Logistics' },
  GALLERIA: { x: 44, z: 15.4, label: 'Nova Galleria' },
  MARINA_HOTEL: { x: 88, z: 15.4, label: 'Marina Bay Hotel' },
  UNIVERSITY: { x: 44, z: 59.4, label: 'Nova City University' },
  BEACH_VILLA: { x: 88, z: 59.4, label: 'Casa del Mar' },
  STEELWORKS: { x: -88, z: 103.4, label: 'Old Steelworks' },
  POOR_ROWS: { x: -44, z: 103.4, label: 'Ironside Lane' },
  HARBOR_MARKET: { x: 0, z: 103.4, label: 'Harbor Market' },
  YACHT_CLUB: { x: 88, z: 103.4, label: 'Nova Yacht Club' },
  BEACH: { x: 122.5, z: 68, label: 'Nova Beach' },
  PROMENADE: { x: 118, z: 5, label: 'Ocean Promenade' },
  DOCK_ALLEY: { x: -80.5, z: 22.0, label: 'Logistics Yard' },
};

export const SPEAKERS = {
  Daniel: { color: '#ffb347', role: 'Childhood friend · Mechanic' },
  Sara: { color: '#67d8ff', role: 'Investigative journalist' },
  Marcus: { color: '#e28b62', role: 'Harbor Market broker' },
  Victor: { color: '#d8c08a', role: 'CEO · Moreno Holdings' },
  Rao: { color: '#91a9ff', role: 'Detective · Internal Affairs' },
  Aryan: { color: '#f0e9dc', role: 'Aryan Khan' },
  Radio: { color: '#9fb3c8', role: 'Nova City Police Radio' },
};

// Block assignments. cx = BLOCKS[col], cz = BLOCKS[row].
// Each entry is consumed by city.js to pick the right architecture kit.
export const BLOCK_PLAN = [
  // north row (downtown skyline)
  { cx: -88, cz: -88, type: 'tower', name: 'MERIDIAN FINANCIAL', style: 'glassBlue', height: 64, w: 18, d: 18, accent: '#6fd4ff', crown: 'spire' },
  { cx: -44, cz: -88, type: 'tower', name: 'NOVA GRAND HOTEL', style: 'hotel', height: 46, w: 20, d: 18, accent: '#ffc46b', crown: 'steps' },
  { cx: 0, cz: -88, type: 'tower', name: 'MORENO TOWER', style: 'darkGold', height: 78, w: 19, d: 19, accent: '#e8bd6a', crown: 'moreno' },
  { cx: 44, cz: -88, type: 'tower', name: 'HARBOR ONE', style: 'glassTeal', height: 58, w: 20, d: 18, accent: '#67f0e2', crown: 'slant' },
  { cx: 88, cz: -88, type: 'tower', name: 'SKYLINE RESIDENCES', style: 'residential', height: 48, w: 19, d: 18, accent: '#ffcf8a', crown: 'terrace' },
  // second row (civic / corporate)
  { cx: -88, cz: -44, type: 'tower', name: 'NOVA GENERAL HOSPITAL', style: 'hospital', height: 27, w: 23, d: 18, accent: '#ff5d55', crown: 'sign' },
  { cx: -44, cz: -44, type: 'tower', name: 'NOVA CITY POLICE', style: 'classic', height: 31, w: 22, d: 18, accent: '#7db4ff', crown: 'sign' },
  { cx: 0, cz: -44, type: 'tower', name: 'METRO BUSINESS CENTER', style: 'corporate', height: 39, w: 20, d: 18, accent: '#ffbd6e', crown: 'steps' },
  { cx: 44, cz: -44, type: 'tower', name: 'NOVA CITY HALL', style: 'classical', height: 24, w: 23, d: 17, accent: '#f0d59b', crown: 'dome' },
  { cx: 88, cz: -44, type: 'tower', name: 'MERIDIAN LOFTS', style: 'residential', height: 37, w: 19, d: 17, accent: '#ffd08e', crown: 'terrace' },
  // middle row (mixed)
  { cx: -88, cz: 0, type: 'warehouse', name: 'HARBOR LOGISTICS', accent: '#ffb24a' },
  { cx: -44, cz: 0, type: 'garage', name: 'KHAN MOTORS' },
  { cx: 0, cz: 0, type: 'park', name: 'NOVA PARK' },
  { cx: 44, cz: 0, type: 'mall', name: 'NOVA GALLERIA', accent: '#ff5ccf' },
  { cx: 88, cz: 0, type: 'tower', name: 'MARINA BAY HOTEL', style: 'hotel', height: 33, w: 21, d: 16, accent: '#ffd08e', crown: 'terrace' },
  // fourth row (residential / campus / beach)
  { cx: -88, cz: 44, type: 'rowhouses', style: 'middle', seed: 31 },
  { cx: -44, cz: 44, type: 'heroHomes' },
  { cx: 0, cz: 44, type: 'heroHomes2' },
  { cx: 44, cz: 44, type: 'university', name: 'NOVA CITY UNIVERSITY' },
  { cx: 88, cz: 44, type: 'beachVilla', name: 'CASA DEL MAR' },
  // south row
  { cx: -88, cz: 88, type: 'factory', name: 'OLD STEELWORKS', accent: '#ff7a45' },
  { cx: -44, cz: 88, type: 'rowhouses', style: 'poor', seed: 53 },
  { cx: 0, cz: 88, type: 'market', name: 'HARBOR MARKET' },
  { cx: 44, cz: 88, type: 'marina', name: 'NOVA MARINA' },
  { cx: 88, cz: 88, type: 'yachtClub', name: 'NOVA YACHT CLUB' },
];
