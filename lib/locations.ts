export type Location = {
  id: string;
  label: string;
  lat: number;
  lng: number;
  zoom: number;
  pitch: number;
  bearing: number;
};

// Global / hero start view — full Pakistan in frame
export const PAKISTAN_VIEW: Location = {
  id: "pakistan",
  label: "PAKISTAN",
  lat: 30.3753,
  lng: 69.3451,
  zoom: 4.3,
  pitch: 30,
  bearing: 0,
};

// Choti Zareen — ISP infrastructure base
export const CHOTI_ZAREEN: Location = {
  id: "choti-zareen",
  label: "CHOTI ZAREEN",
  lat: 31.082,
  lng: 70.917,
  zoom: 12,
  pitch: 50,
  bearing: 15,
};

// Lahore — UMT + asmaan.com HQ
export const LAHORE: Location = {
  id: "lahore",
  label: "LAHORE",
  lat: 31.4504,
  lng: 74.2728,
  zoom: 11.5,
  pitch: 45,
  bearing: -10,
};

// Final view — back out to South Asia
export const SOUTH_ASIA: Location = {
  id: "south-asia",
  label: "OPEN",
  lat: 25.0,
  lng: 75.0,
  zoom: 3.5,
  pitch: 0,
  bearing: 0,
};

// Map section id → location. Used by the scroll sync.
export const SECTION_LOCATIONS: Record<string, Location> = {
  hero: PAKISTAN_VIEW,
  about: PAKISTAN_VIEW,
  field: CHOTI_ZAREEN,
  projects: LAHORE,
  stack: LAHORE,
  contact: SOUTH_ASIA,
};
