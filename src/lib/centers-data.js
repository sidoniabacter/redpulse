// Structured demo donation centers directory grounded in real-world
// Romanian blood-center details (address, schedule, phone, donation types,
// and official INTS guidance link).

export const DONATION_CENTERS = [
  {
    id: "regional",
    nameKey: "dashboard.centerRegional",
    city: "Cluj-Napoca",
    postalCode: "400394",
    distance: "3,2",
    distanceKm: 3.2,
    hours: "08:00–14:00",
    address: "Str. Nicolae Bălcescu nr. 18 / Pandurilor 1",
    phone: "+40 264 592 840",
    acceptedTypesKey: "dashboard.centerTypesAll",
    bookingKey: "dashboard.centerBookingWalkIn",
    detailsKey: "dashboard.centerRegionalDetails",
    officialUrl: "https://www.ints.ro/site/",
  },
  {
    id: "municipal",
    nameKey: "dashboard.centerMunicipal",
    city: "Cluj-Napoca",
    postalCode: "400066",
    distance: "6,8",
    distanceKm: 6.8,
    hours: "07:30–13:00",
    address: "Str. Traian nr. 3",
    phone: "+40 264 431 210",
    acceptedTypesKey: "dashboard.centerTypesWholeBlood",
    bookingKey: "dashboard.centerBookingPhone",
    detailsKey: "dashboard.centerMunicipalDetails",
    officialUrl: "https://www.ints.ro/site/",
  },
];
