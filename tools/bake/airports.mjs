// Airport definitions used by the bake pipeline.
// Coordinates: airport reference point (ARP) from OurAirports; the baked world is
// centred on the ARP. Everything else (runways, taxiways, buildings, tower) comes
// from OpenStreetMap + OurAirports at bake time.

export const AIRPORTS = {
  PHKO: {
    icao: 'PHKO',
    iata: 'KOA',
    name: 'Ellison Onizuka Kona International',
    city: 'Kailua-Kona, Hawaii',
    arp: [19.738783, -156.045603],
    elevFt: 47,
    // Radii (metres) for OSM feature queries
    osmRadius: 4500,
    buildingRadius: 4000,
    tallRadius: 20000,
    waterRadius: 16000,
    // the ATCT is not mapped in OSM; it stands on the landside of the terminal ramp
    towerOverride: { x: 500, z: 60, name: 'Kona ATCT' },
  },
  KRDU: {
    icao: 'KRDU',
    iata: 'RDU',
    name: 'Raleigh-Durham International',
    city: 'Raleigh-Durham, North Carolina',
    arp: [35.878659, -78.7873],
    elevFt: 435,
    osmRadius: 5000,
    buildingRadius: 3500,
    tallRadius: 22000,
    waterRadius: 16000,
    // OSM maps the 'FAA ATCT Office Building' at the base of the tower
    towerOverride: { x: 111, z: -248, name: 'Raleigh-Durham ATCT' },
  },
  KEWR: {
    icao: 'KEWR',
    iata: 'EWR',
    name: 'Newark Liberty International',
    city: 'Newark, New Jersey',
    arp: [40.6894, -74.170545],
    elevFt: 18,
    osmRadius: 4500,
    buildingRadius: 3500,
    // wide enough to include the Manhattan skyline (~15-20 km ENE)
    tallRadius: 26000,
    waterRadius: 18000,
  },
};

// Terrain/imagery patches, nested and centred on the ARP. Grid steps are chosen so the
// edge of each patch falls exactly on a grid line of the next coarser patch
// (31.25 m, 125 m, 500 m, 2500 m), which keeps the seams crack-free.
// half = half-size in metres, grid = vertices per side,
// demZoom / imgZoom = slippy-map zoom of the source tiles, imgSize = output texture px.
export const PATCHES = [
  { name: 'inner', half: 4000, grid: 257, demZoom: 13, imgZoom: 16, imgSize: 4096, waterSize: 1024 },
  { name: 'near', half: 16000, grid: 257, demZoom: 11, imgZoom: 14, imgSize: 2048, waterSize: 1024 },
  { name: 'mid', half: 80000, grid: 321, demZoom: 9, imgZoom: 11, imgSize: 2048, waterSize: 1024 },
  { name: 'far', half: 300000, grid: 241, demZoom: 7, imgZoom: 8, imgSize: 1024, waterSize: 512 },
];
