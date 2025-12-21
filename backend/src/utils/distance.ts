export interface LatLng {
  lat: number;
  lng: number;
}

/* ===========================
   CITY COORDINATES
=========================== */
const CITY_COORDS: Record<string, LatLng> = {
  delhi: { lat: 28.6139, lng: 77.2090 },
  dehradun: { lat: 30.3165, lng: 78.0322 },
  mumbai: { lat: 19.0760, lng: 72.8777 },
  bengaluru: { lat: 12.9716, lng: 77.5946 },
  chennai: { lat: 13.0827, lng: 80.2707 },
  kolkata: { lat: 22.5726, lng: 88.3639 },
};

/* ===========================
   NORMALIZE LOCATION
=========================== */
const normalizeLocation = (place: string): string => {
  const p = place.toLowerCase();

  if (p === "warehouse") return "delhi"; // 🔴 IMPORTANT FIX

  return p;
};

/* ===========================
   HAVERSINE DISTANCE
=========================== */
export const calculateDistanceKm = (
  origin: string,
  destination: string
): number => {
  const oKey = normalizeLocation(origin);
  const dKey = normalizeLocation(destination);

  const o = CITY_COORDS[oKey];
  const d = CITY_COORDS[dKey];

  if (!o || !d) {
    console.warn(
      `Distance not found for ${origin} → ${destination}`
    );
    return 0;
  }

  const toRad = (v: number) => (v * Math.PI) / 180;
  const R = 6371;

  const dLat = toRad(d.lat - o.lat);
  const dLng = toRad(d.lng - o.lng);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(o.lat)) *
      Math.cos(toRad(d.lat)) *
      Math.sin(dLng / 2) ** 2;

  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
};
