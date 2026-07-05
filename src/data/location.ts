// Single source of truth for the company location, shared by the header,
// footer, and both /about and /contact pages (uz + ru). Update coordinates
// here only — every page link and embedded map pulls from this file.
export const MAPS_SHORT_URL = "https://maps.app.goo.gl/Kiv4Z4ZSBZCeXGfF6";

export const MAPS_COORDS = { lat: 41.261271, lng: 69.196083 };

export const MAPS_EMBED_SRC = `https://maps.google.com/maps?q=${MAPS_COORDS.lat},${MAPS_COORDS.lng}&z=16&output=embed`;

export const ADDRESS = {
  uz: "Toshkent shahri, Chilonzor tumani",
  ru: "г. Ташкент, Чиланзарский район",
} as const;
