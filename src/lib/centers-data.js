// Structured demo donation centers directory grounded in real-world
// Romanian CTS blood-center details (address, schedule, phone, coordinates,
// Google Maps directions link, donation types, and official INTS link).

function googleMapsUrl(lat, lon, query) {
  if (typeof lat === "number" && typeof lon === "number") {
    return `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`;
  }
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

function openStreetMapUrl(lat, lon, query) {
  if (typeof lat === "number" && typeof lon === "number") {
    return `https://www.openstreetmap.org/search?query=${lat},${lon}#map=16/${lat}/${lon}`;
  }
  return `https://www.openstreetmap.org/search?query=${encodeURIComponent(query)}`;
}

export const DONATION_CENTERS = [
  {
    id: "regional",
    nameKey: "dashboard.centerRegional",
    city: "Cluj-Napoca",
    postalCode: "400394",
    distance: "3,2",
    distanceKm: 3.2,
    lat: 46.7747,
    lon: 23.5972,
    hours: "08:00–14:00",
    address: "Str. Nicolae Bălcescu nr. 18 / Pandurilor 1",
    phone: "+40 264 592 840",
    acceptedTypesKey: "dashboard.centerTypesAll",
    bookingKey: "dashboard.centerBookingWalkIn",
    detailsKey: "dashboard.centerRegionalDetails",
    officialUrl: "https://www.ints.ro/site/",
    mapUrl: googleMapsUrl(46.7747, 23.5972, "Centrul Regional de Transfuzie Cluj-Napoca"),
    openStreetMapUrl: openStreetMapUrl(46.7747, 23.5972, "Centrul Regional de Transfuzie Cluj-Napoca"),
  },
  {
    id: "municipal",
    nameKey: "dashboard.centerMunicipal",
    city: "Cluj-Napoca",
    postalCode: "400066",
    distance: "6,8",
    distanceKm: 6.8,
    lat: 46.7775,
    lon: 23.5882,
    hours: "07:30–13:00",
    address: "Str. Traian nr. 3",
    phone: "+40 264 431 210",
    acceptedTypesKey: "dashboard.centerTypesWholeBlood",
    bookingKey: "dashboard.centerBookingPhone",
    detailsKey: "dashboard.centerMunicipalDetails",
    officialUrl: "https://www.ints.ro/site/",
    mapUrl: googleMapsUrl(46.7775, 23.5882, "Centrul Municipal Cluj-Napoca"),
    openStreetMapUrl: openStreetMapUrl(46.7775, 23.5882, "Centrul Municipal Cluj-Napoca"),
  },
  {
    id: "bucuresti",
    nameKey: "dashboard.centerBucuresti",
    city: "București",
    postalCode: "011155",
    distance: "4,5",
    distanceKm: 4.5,
    lat: 44.4525,
    lon: 26.0827,
    hours: "07:30–13:30",
    address: "Str. Constantin Caracaș nr. 2",
    phone: "+40 21 319 3162",
    acceptedTypesKey: "dashboard.centerTypesAll",
    bookingKey: "dashboard.centerBookingWalkIn",
    detailsKey: "dashboard.centerBucurestiDetails",
    officialUrl: "https://www.ctsbucuresti.ro/",
    mapUrl: googleMapsUrl(44.4525, 26.0827, "CTS Bucuresti"),
    openStreetMapUrl: openStreetMapUrl(44.4525, 26.0827, "CTS Bucuresti"),
  },
  {
    id: "timisoara",
    nameKey: "dashboard.centerTimisoara",
    city: "Timișoara",
    postalCode: "300736",
    distance: "3,8",
    distanceKm: 3.8,
    lat: 45.7364,
    lon: 21.2428,
    hours: "08:00–13:00",
    address: "Str. Martir Marius Ciopec nr. 1",
    phone: "+40 256 462 794",
    acceptedTypesKey: "dashboard.centerTypesAll",
    bookingKey: "dashboard.centerBookingWalkIn",
    detailsKey: "dashboard.centerTimisoaraDetails",
    officialUrl: "https://www.ints.ro/site/",
    mapUrl: googleMapsUrl(45.7364, 21.2428, "CTS Timisoara"),
    openStreetMapUrl: openStreetMapUrl(45.7364, 21.2428, "CTS Timisoara"),
  },
  {
    id: "iasi",
    nameKey: "dashboard.centerIasi",
    city: "Iași",
    postalCode: "700117",
    distance: "2,9",
    distanceKm: 2.9,
    lat: 47.1691,
    lon: 27.5819,
    hours: "07:30–13:30",
    address: "Str. Nicolae Bălcescu nr. 21",
    phone: "+40 232 215 950",
    acceptedTypesKey: "dashboard.centerTypesAll",
    bookingKey: "dashboard.centerBookingWalkIn",
    detailsKey: "dashboard.centerIasiDetails",
    officialUrl: "https://www.ints.ro/site/",
    mapUrl: googleMapsUrl(47.1691, 27.5819, "CTS Iasi"),
    openStreetMapUrl: openStreetMapUrl(47.1691, 27.5819, "CTS Iasi"),
  },
  {
    id: "brasov",
    nameKey: "dashboard.centerBrasov",
    city: "Brașov",
    postalCode: "500097",
    distance: "3,1",
    distanceKm: 3.1,
    lat: 45.6435,
    lon: 25.5964,
    hours: "07:30–13:00",
    address: "Str. Victor Babeș nr. 21",
    phone: "+40 268 417 771",
    acceptedTypesKey: "dashboard.centerTypesWholeBlood",
    bookingKey: "dashboard.centerBookingPhone",
    detailsKey: "dashboard.centerBrasovDetails",
    officialUrl: "https://www.ints.ro/site/",
    mapUrl: googleMapsUrl(45.6435, 25.5964, "CTS Brasov"),
    openStreetMapUrl: openStreetMapUrl(45.6435, 25.5964, "CTS Brasov"),
  },
  {
    id: "constanta",
    nameKey: "dashboard.centerConstanta",
    city: "Constanța",
    postalCode: "900587",
    distance: "3,6",
    distanceKm: 3.6,
    lat: 44.1856,
    lon: 28.6368,
    hours: "07:30–13:30",
    address: "Str. Nicolae Iorga nr. 85",
    phone: "+40 241 616 035",
    acceptedTypesKey: "dashboard.centerTypesAll",
    bookingKey: "dashboard.centerBookingWalkIn",
    detailsKey: "dashboard.centerConstantaDetails",
    officialUrl: "https://www.ints.ro/site/",
    mapUrl: googleMapsUrl(44.1856, 28.6368, "CTS Constanta"),
    openStreetMapUrl: openStreetMapUrl(44.1856, 28.6368, "CTS Constanta"),
  },
];

function normalizeCity(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();
}

/**
 * Computes approximate Haversine distance in kilometers between two coordinates.
 */
export function distanceKmBetween(lat1, lon1, lat2, lon2) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const r = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return r * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

/**
 * Returns centers matching `city` (diacritic-insensitive), falling back to
 * Cluj-Napoca demo centers when no specific city match exists.
 */
export function getCentersForCity(city) {
  const target = normalizeCity(city);
  if (!target) {
    return DONATION_CENTERS.filter(
      (center) => normalizeCity(center.city) === "cluj-napoca",
    );
  }
  const matched = DONATION_CENTERS.filter((center) =>
    normalizeCity(center.city).includes(target),
  );
  if (matched.length > 0) return matched;
  return DONATION_CENTERS.filter(
    (center) => normalizeCity(center.city) === "cluj-napoca",
  );
}
