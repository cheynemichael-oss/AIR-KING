// Operational configuration for each AIR KING assignment. Geometry comes from
// the baked OpenStreetMap data; this file holds what a tower controller would
// find in the facility's SOPs: runway flow, frequencies, departure procedures,
// arrival gates, ATIS weather and the traffic mix.

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface SidDef {
  name: string; // spoken/printed SID or "radar vectors"
  runways: string[];
  /** initial heading after takeoff (magnetic, deg), applied at turnAltFt */
  turnHdg: number;
  turnAltFt: number;
  climbFt: number; // initial altitude in clearance
  expectFl: number; // "expect FLxxx 10 minutes after departure"
  climbVia: boolean;
  dests: string[]; // ICAO codes routed via this SID
  transition?: string;
}

export interface ArrivalGate {
  name: string;
  bearing: number; // true bearing FROM airport to the gate (deg)
  distNm: number;
  altFt: number;
  weight: number;
  from: string[];
}

export interface TrafficEntry {
  w: number;
  airline?: string; // airline code, or undefined for GA
  types: string[];
  dests: string[]; // origins for arrivals / destinations for departures
  flightRange?: [number, number];
}

export interface AirportConfig {
  icao: string;
  iata: string;
  difficulty: Difficulty;
  hub: string;
  name: string;
  shortName: string;
  city: string;
  blurb: string;
  facility: string; // "Kona", "Portland", "San Francisco"
  magVar: number; // degrees east
  utcOffset: number; // hours (standard time in December)
  towerHeightM: number; // fallback cab floor height above ground
  towerFallback?: { x: number; z: number };
  freqs: { atis: string; cd: string; gnd: string; twr: string; dep: string; app: string };
  depFacility: string; // "NorCal Departure"
  appFacility: string;
  arrRunways: string[];
  depRunways: string[];
  /** runway ends used only for some types (e.g. heavies) */
  heavyDepRunways?: string[];
  wind: { dir: number; kt: number; gust?: number };
  altimeter: number;
  atis: string;
  sky: string;
  tempC: number;
  dewC: number;
  sids: SidDef[];
  gates: ArrivalGate[];
  arrivals: TrafficEntry[];
  departures: TrafficEntry[];
  /** movements per hour at 1x */
  rate: number;
  arrivalShare: number;
  crewCount: number;
  /** positions the crew works by default (the rest are the player's) */
  defaultCrewPositions: ('CD' | 'GND' | 'TWR')[];
}

export const DEST_NAMES: Record<string, string> = {
  PHNL: 'Honolulu', PHOG: 'Kahului', PHLI: 'Lihue', PHTO: 'Hilo', PHMK: 'Molokai',
  KLAX: 'Los Angeles', KSFO: 'San Francisco', KSEA: 'Seattle', KPDX: 'Portland', KDEN: 'Denver',
  KPHX: 'Phoenix', KLAS: 'Las Vegas', KSLC: 'Salt Lake City', KDFW: 'Dallas Fort Worth', KORD: 'Chicago O’Hare',
  KJFK: 'Kennedy', KBOS: 'Boston', KSAN: 'San Diego', KSJC: 'San Jose', KOAK: 'Oakland', KSMF: 'Sacramento',
  KBOI: 'Boise', KGEG: 'Spokane', KMFR: 'Medford', KEUG: 'Eugene', KRDM: 'Redmond', KANC: 'Anchorage', PANC: 'Anchorage',
  KATL: 'Atlanta', KIAD: 'Dulles', KMSP: 'Minneapolis', KAUS: 'Austin', KONT: 'Ontario', KBUR: 'Burbank', KSNA: 'John Wayne',
  RJAA: 'Tokyo Narita', RKSI: 'Seoul Incheon', VHHH: 'Hong Kong', RCTP: 'Taipei', WSSS: 'Singapore', YSSY: 'Sydney',
  NZAA: 'Auckland', EGLL: 'London Heathrow', EDDF: 'Frankfurt', LFPG: 'Paris de Gaulle', CYVR: 'Vancouver', CYYC: 'Calgary',
  MMSD: 'San Jose del Cabo', MMUN: 'Cancun', KHIO: 'Hillsboro', KTTD: 'Troutdale', KAST: 'Astoria', PHJH: 'Kapalua',
  KCLT: 'Charlotte', KLGA: 'LaGuardia', KEWR: 'Newark', KDCA: 'Washington National', KPHL: 'Philadelphia', KMCO: 'Orlando',
  KFLL: 'Fort Lauderdale', KMIA: 'Miami', KTPA: 'Tampa', KBNA: 'Nashville', KMSY: 'New Orleans', KIAH: 'Houston Intercontinental',
  KDTW: 'Detroit', KMEM: 'Memphis', KIND: 'Indianapolis', KRDU: 'Raleigh-Durham', CYYZ: 'Toronto', CYUL: 'Montreal',
  EHAM: 'Amsterdam', EIDW: 'Dublin', LSZH: 'Zurich', LIRF: 'Rome', OMDB: 'Dubai', VABB: 'Mumbai', TJSJ: 'San Juan',
  MDPC: 'Punta Cana', KTTA: 'Sanford', KJNX: 'Johnston County', KIGX: 'Chapel Hill', KHRJ: 'Harnett County',
};

export const AIRPORT_CONFIGS: Record<Difficulty, AirportConfig> = {
  easy: {
    icao: 'PHKO',
    iata: 'KOA',
    difficulty: 'easy',
    hub: 'Small hub',
    name: 'Ellison Onizuka Kona International',
    shortName: 'Kona',
    city: 'Kailua-Kona, Hawaiʻi',
    blurb: 'One 11,000 ft runway on the lava fields of the Kona coast. Interisland jets, mainland flights and general aviation under the slopes of Hualālai.',
    facility: 'Kona',
    magVar: 9,
    utcOffset: -10,
    towerHeightM: 24,
    freqs: { atis: '127.4', cd: '121.9', gnd: '121.9', twr: '120.3', dep: '126.0', app: '126.0' },
    depFacility: 'Honolulu Center',
    appFacility: 'Honolulu Center',
    arrRunways: ['17'],
    depRunways: ['17'],
    wind: { dir: 200, kt: 8 },
    altimeter: 30.02,
    atis: 'K',
    sky: 'few clouds at 3,500, scattered 6,000',
    tempC: 28,
    dewC: 19,
    sids: [
      { name: 'radar vectors', runways: ['17', '35'], turnHdg: 270, turnAltFt: 600, climbFt: 5000, expectFl: 220, climbVia: false, dests: ['PHNL', 'PHOG', 'PHLI', 'PHMK', 'PHJH'] },
      { name: 'radar vectors', runways: ['17', '35'], turnHdg: 230, turnAltFt: 800, climbFt: 7000, expectFl: 350, climbVia: false, dests: ['KLAX', 'KSFO', 'KSEA', 'KPDX', 'KDEN', 'KPHX', 'KLAS', 'KSAN', 'KSJC', 'KOAK', 'CYVR'] },
    ],
    gates: [
      { name: 'UPP', bearing: 345, distNm: 28, altFt: 8000, weight: 3, from: ['PHNL', 'PHOG', 'PHLI', 'PHJH'] },
      { name: 'MUE', bearing: 18, distNm: 30, altFt: 10000, weight: 2, from: ['KLAX', 'KSFO', 'KSEA', 'KPDX', 'KOAK', 'KSJC', 'CYVR', 'KPHX'] },
      { name: 'KOA', bearing: 300, distNm: 24, altFt: 6000, weight: 1, from: ['PHNL', 'PHMK'] },
    ],
    arrivals: [
      { w: 5, airline: 'IHX', types: ['B712', 'A21N'], dests: ['PHNL', 'PHOG', 'PHLI'], flightRange: [100, 399] },
      { w: 3, airline: 'KMN', types: ['B712', 'A320'], dests: ['PHNL', 'PHOG'], flightRange: [1200, 1499] },
      { w: 3, airline: 'SWD', types: ['B738', 'B39M'], dests: ['KLAX', 'KSFO', 'KPHX', 'KOAK', 'KSJC'], flightRange: [600, 899] },
      { w: 2, airline: 'CDA', types: ['B738', 'A21N'], dests: ['KSEA', 'KPDX', 'CYVR'], flightRange: [800, 899] },
      { w: 1, airline: 'BYL', types: ['A21N', 'B752'], dests: ['KSFO', 'KDEN'], flightRange: [1500, 1599] },
      { w: 1, airline: 'FWY', types: ['B763'], dests: ['PHNL'], flightRange: [3100, 3199] },
      { w: 2, types: ['C172', 'BE20'], dests: ['PHTO', 'PHOG', 'PHMK'] },
    ],
    departures: [
      { w: 5, airline: 'IHX', types: ['B712', 'A21N'], dests: ['PHNL', 'PHOG', 'PHLI'], flightRange: [100, 399] },
      { w: 3, airline: 'KMN', types: ['B712', 'A320'], dests: ['PHNL', 'PHOG'], flightRange: [1200, 1499] },
      { w: 3, airline: 'SWD', types: ['B738', 'B39M'], dests: ['KLAX', 'KSFO', 'KPHX', 'KOAK', 'KSJC'], flightRange: [600, 899] },
      { w: 2, airline: 'CDA', types: ['B738', 'A21N'], dests: ['KSEA', 'KPDX', 'CYVR'], flightRange: [800, 899] },
      { w: 1, airline: 'BYL', types: ['A21N', 'B752'], dests: ['KSFO', 'KDEN'], flightRange: [1500, 1599] },
      { w: 1, airline: 'FWY', types: ['B763'], dests: ['PHNL'], flightRange: [3100, 3199] },
      { w: 2, types: ['C172', 'BE20'], dests: ['PHTO', 'PHOG', 'PHMK'] },
    ],
    rate: 24,
    arrivalShare: 0.5,
    crewCount: 2,
    defaultCrewPositions: [],
  },

  medium: {
    icao: 'KRDU',
    iata: 'RDU',
    difficulty: 'medium',
    hub: 'Medium hub',
    name: 'Raleigh-Durham International',
    shortName: 'Raleigh-Durham',
    city: 'Raleigh-Durham, North Carolina',
    blurb: 'Widely spaced parallel runways cut into the pine forests of the Research Triangle. Mainline and regional jets, transatlantic heavies and a steady stream of general aviation.',
    facility: 'Raleigh-Durham',
    magVar: -9,
    utcOffset: -5,
    towerHeightM: 44,
    freqs: { atis: '123.8', cd: '120.1', gnd: '121.7', twr: '119.3', dep: '125.3', app: '124.8' },
    depFacility: 'Raleigh Departure',
    appFacility: 'Raleigh Approach',
    arrRunways: ['23R', '23L'],
    depRunways: ['23L', '23R'],
    wind: { dir: 220, kt: 9 },
    altimeter: 30.08,
    atis: 'D',
    sky: 'few clouds at 4,000, scattered 25,000',
    tempC: 14,
    dewC: 6,
    sids: [
      { name: 'radar vectors', runways: ['23L', '23R', '5L', '5R'], turnHdg: 200, turnAltFt: 1000, climbFt: 4000, expectFl: 330, climbVia: false, dests: ['KATL', 'KMCO', 'KFLL', 'KMIA', 'KTPA', 'KCLT', 'KDFW', 'KIAH', 'KMSY', 'KBNA'] },
      { name: 'radar vectors', runways: ['23L', '23R', '5L', '5R'], turnHdg: 260, turnAltFt: 1000, climbFt: 4000, expectFl: 350, climbVia: false, dests: ['KORD', 'KDEN', 'KLAX', 'KSFO', 'KSEA', 'KPHX', 'KLAS', 'KDTW', 'KMSP', 'KSLC', 'CYYZ'] },
      { name: 'radar vectors', runways: ['23L', '23R', '5L', '5R'], turnHdg: 280, turnAltFt: 1500, climbFt: 4000, expectFl: 340, climbVia: false, dests: ['KJFK', 'KLGA', 'KEWR', 'KBOS', 'KDCA', 'KIAD', 'KPHL', 'EGLL', 'LFPG', 'EDDF'] },
    ],
    gates: [
      { name: 'DUWON', bearing: 260, distNm: 30, altFt: 10000, weight: 3, from: ['KATL', 'KDFW', 'KIAH', 'KBNA', 'KMSY', 'KORD', 'KDEN', 'KLAX', 'KSFO', 'KSEA', 'KPHX', 'KLAS', 'KSLC', 'KMSP', 'KDTW'] },
      { name: 'FSHER', bearing: 185, distNm: 30, altFt: 9000, weight: 2, from: ['KMCO', 'KFLL', 'KMIA', 'KTPA', 'KCLT'] },
      { name: 'TYI', bearing: 35, distNm: 32, altFt: 11000, weight: 3, from: ['KJFK', 'KLGA', 'KEWR', 'KBOS', 'KDCA', 'KIAD', 'KPHL', 'CYYZ', 'EGLL', 'LFPG', 'EDDF'] },
    ],
    arrivals: [
      { w: 6, airline: 'PCR', types: ['A320', 'B738', 'A21N'], dests: ['KATL', 'KDFW', 'KCLT', 'KORD', 'KMSP', 'KDTW', 'KLGA', 'KBOS'], flightRange: [400, 2499] },
      { w: 4, airline: 'SMX', types: ['E175', 'DH8D'], dests: ['KCLT', 'KIAD', 'KLGA', 'KJFK', 'KPHL', 'KDCA', 'KBNA'], flightRange: [4000, 4999] },
      { w: 4, airline: 'SWD', types: ['B738', 'B39M'], dests: ['KMCO', 'KFLL', 'KTPA', 'KBNA', 'KDEN', 'KMSY', 'KIAH'], flightRange: [1000, 1999] },
      { w: 2, airline: 'BYL', types: ['A320', 'B738'], dests: ['KEWR', 'KSFO', 'KDEN', 'KLAX'], flightRange: [300, 699] },
      { w: 1, airline: 'NSX', types: ['A359', 'B789'], dests: ['EGLL', 'LFPG', 'EDDF'], flightRange: [70, 79] },
      { w: 1, airline: 'FWY', types: ['B763'], dests: ['KMEM', 'KIND'], flightRange: [6100, 6199] },
      { w: 2, types: ['BE20', 'C172'], dests: ['KTTA', 'KJNX', 'KIGX', 'KHRJ'] },
    ],
    departures: [
      { w: 6, airline: 'PCR', types: ['A320', 'B738', 'A21N'], dests: ['KATL', 'KDFW', 'KCLT', 'KORD', 'KMSP', 'KDTW', 'KLGA', 'KBOS'], flightRange: [400, 2499] },
      { w: 4, airline: 'SMX', types: ['E175', 'DH8D'], dests: ['KCLT', 'KIAD', 'KLGA', 'KJFK', 'KPHL', 'KDCA', 'KBNA'], flightRange: [4000, 4999] },
      { w: 4, airline: 'SWD', types: ['B738', 'B39M'], dests: ['KMCO', 'KFLL', 'KTPA', 'KBNA', 'KDEN', 'KMSY', 'KIAH'], flightRange: [1000, 1999] },
      { w: 2, airline: 'BYL', types: ['A320', 'B738'], dests: ['KEWR', 'KSFO', 'KDEN', 'KLAX'], flightRange: [300, 699] },
      { w: 1, airline: 'NSX', types: ['A359', 'B789'], dests: ['EGLL', 'LFPG', 'EDDF'], flightRange: [70, 79] },
      { w: 1, airline: 'FWY', types: ['B763'], dests: ['KMEM', 'KIND'], flightRange: [6100, 6199] },
      { w: 2, types: ['BE20', 'C172'], dests: ['KTTA', 'KJNX', 'KIGX', 'KHRJ'] },
    ],
    rate: 34,
    arrivalShare: 0.5,
    crewCount: 3,
    defaultCrewPositions: [],
  },

  hard: {
    icao: 'KEWR',
    iata: 'EWR',
    difficulty: 'hard',
    hub: 'Large hub',
    name: 'Newark Liberty International',
    shortName: 'Newark',
    city: 'Newark, New Jersey',
    blurb: 'Closely spaced parallels squeezed between the Turnpike and Newark Bay, Manhattan on the horizon. Land 22L, depart 22R, and cross nearly every arrival over the departure runway between take-off rolls.',
    facility: 'Newark',
    magVar: -13,
    utcOffset: -5,
    towerHeightM: 78,
    freqs: { atis: '115.7', cd: '118.85', gnd: '121.8', twr: '118.3', dep: '119.2', app: '128.55' },
    depFacility: 'New York Departure',
    appFacility: 'New York Approach',
    arrRunways: ['22L'],
    depRunways: ['22R'],
    wind: { dir: 260, kt: 14, gust: 22 },
    altimeter: 29.92,
    atis: 'V',
    sky: 'few clouds at 3,500, broken 9,000',
    tempC: 6,
    dewC: -2,
    sids: [
      { name: 'NEWARK FIVE', runways: ['22R', '22L', '4L', '4R', '29', '11'], turnHdg: 190, turnAltFt: 600, climbFt: 2500, expectFl: 280, climbVia: false, dests: ['KATL', 'KMCO', 'KFLL', 'KMIA', 'KTPA', 'KCLT', 'KRDU', 'KIAH', 'KDFW', 'KMSY', 'TJSJ', 'MMUN', 'MDPC'], transition: 'WHITE' },
      { name: 'NEWARK FIVE', runways: ['22R', '22L', '4L', '4R', '29', '11'], turnHdg: 240, turnAltFt: 600, climbFt: 2500, expectFl: 330, climbVia: false, dests: ['KORD', 'KDEN', 'KSFO', 'KLAX', 'KSEA', 'KLAS', 'KPHX', 'KSLC', 'KMSP', 'KDTW', 'KBNA', 'KAUS', 'KSAN', 'RJAA', 'VHHH'], transition: 'ELIOT' },
      { name: 'NEWARK FIVE', runways: ['22R', '22L', '4L', '4R', '29', '11'], turnHdg: 260, turnAltFt: 600, climbFt: 2500, expectFl: 350, climbVia: false, dests: ['KBOS', 'CYYZ', 'CYUL', 'EGLL', 'EDDF', 'LFPG', 'EHAM', 'EIDW', 'LSZH', 'LIRF', 'OMDB', 'VABB'], transition: 'COATE' },
    ],
    gates: [
      { name: 'PHLBO', bearing: 225, distNm: 30, altFt: 11000, weight: 3, from: ['KATL', 'KMCO', 'KFLL', 'KMIA', 'KTPA', 'KCLT', 'KRDU', 'KIAH', 'KDFW', 'KMSY', 'TJSJ', 'MMUN', 'MDPC'] },
      { name: 'FLOSI', bearing: 285, distNm: 32, altFt: 12000, weight: 4, from: ['KORD', 'KDEN', 'KSFO', 'KLAX', 'KSEA', 'KLAS', 'KPHX', 'KSLC', 'KMSP', 'KDTW', 'KBNA', 'KAUS', 'KSAN', 'CYYZ', 'RJAA', 'VHHH'] },
      { name: 'MERIT', bearing: 45, distNm: 30, altFt: 11000, weight: 3, from: ['KBOS', 'CYUL', 'EGLL', 'EDDF', 'LFPG', 'EHAM', 'EIDW', 'LSZH', 'LIRF', 'OMDB', 'VABB'] },
    ],
    arrivals: [
      { w: 8, airline: 'MRX', types: ['A320', 'A21N', 'B738', 'B39M', 'B752'], dests: ['KORD', 'KDEN', 'KSFO', 'KLAX', 'KATL', 'KMCO', 'KFLL', 'KBOS', 'KIAH', 'KLAS', 'KSEA', 'TJSJ', 'MMUN'], flightRange: [200, 2499] },
      { w: 3, airline: 'MRX', types: ['B763', 'B77W', 'B789'], dests: ['EGLL', 'EDDF', 'LFPG', 'EHAM', 'EIDW', 'LSZH', 'RJAA', 'VHHH', 'VABB'], flightRange: [10, 199] },
      { w: 5, airline: 'SMX', types: ['E175', 'DH8D'], dests: ['KBOS', 'KDCA', 'KRDU', 'KCLT', 'KBNA', 'KDTW', 'CYYZ', 'CYUL'], flightRange: [3000, 4999] },
      { w: 2, airline: 'PCR', types: ['A320', 'B738'], dests: ['KATL', 'KDFW', 'KDTW', 'KMSP'], flightRange: [400, 999] },
      { w: 2, airline: 'SWD', types: ['B738', 'B39M'], dests: ['KMCO', 'KFLL', 'KTPA', 'KAUS', 'KBNA'], flightRange: [1000, 1999] },
      { w: 1, airline: 'NSX', types: ['A359'], dests: ['EDDF', 'LSZH', 'EHAM'], flightRange: [400, 409] },
      { w: 1, airline: 'OSX', types: ['B77W', 'A359'], dests: ['VHHH', 'RJAA', 'OMDB'], flightRange: [30, 39] },
      { w: 2, airline: 'FWY', types: ['B763', 'B744'], dests: ['KMEM', 'KIND', 'PANC', 'KONT'], flightRange: [8100, 8199] },
    ],
    departures: [
      { w: 8, airline: 'MRX', types: ['A320', 'A21N', 'B738', 'B39M', 'B752'], dests: ['KORD', 'KDEN', 'KSFO', 'KLAX', 'KATL', 'KMCO', 'KFLL', 'KBOS', 'KIAH', 'KLAS', 'KSEA', 'TJSJ', 'MMUN'], flightRange: [200, 2499] },
      { w: 3, airline: 'MRX', types: ['B763', 'B77W', 'B789'], dests: ['EGLL', 'EDDF', 'LFPG', 'EHAM', 'EIDW', 'LSZH', 'RJAA', 'VHHH', 'VABB'], flightRange: [10, 199] },
      { w: 5, airline: 'SMX', types: ['E175', 'DH8D'], dests: ['KBOS', 'KDCA', 'KRDU', 'KCLT', 'KBNA', 'KDTW', 'CYYZ', 'CYUL'], flightRange: [3000, 4999] },
      { w: 2, airline: 'PCR', types: ['A320', 'B738'], dests: ['KATL', 'KDFW', 'KDTW', 'KMSP'], flightRange: [400, 999] },
      { w: 2, airline: 'SWD', types: ['B738', 'B39M'], dests: ['KMCO', 'KFLL', 'KTPA', 'KAUS', 'KBNA'], flightRange: [1000, 1999] },
      { w: 1, airline: 'NSX', types: ['A359'], dests: ['EDDF', 'LSZH', 'EHAM'], flightRange: [400, 409] },
      { w: 1, airline: 'OSX', types: ['B77W', 'A359'], dests: ['VHHH', 'RJAA', 'OMDB'], flightRange: [30, 39] },
      { w: 2, airline: 'FWY', types: ['B763', 'B744'], dests: ['KMEM', 'KIND', 'PANC', 'KONT'], flightRange: [8100, 8199] },
    ],
    rate: 50,
    arrivalShare: 0.5,
    crewCount: 5,
    defaultCrewPositions: ['CD'],
  },
};
