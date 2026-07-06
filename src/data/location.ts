// Thin re-export layer over site-settings.json (the CMS-editable source of
// truth) so existing imports of MAPS_SHORT_URL / ADDRESS / etc. across the
// header, footer, and about/contact pages don't need to change.
import settings from "./site-settings.json";

export const MAPS_SHORT_URL = settings.mapsShortUrl;

export const MAPS_COORDS = settings.mapsCoords;

export const MAPS_EMBED_SRC = `https://maps.google.com/maps?q=${MAPS_COORDS.lat},${MAPS_COORDS.lng}&z=16&output=embed`;

export const ADDRESS = settings.address;
