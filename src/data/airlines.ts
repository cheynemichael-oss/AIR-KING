// Fictional operators. Callsigns follow real ATC conventions (telephony
// designator + flight number) but every airline here is invented for AIR KING.

export interface Airline {
  code: string; // ICAO-style 3-letter designator (fictional)
  name: string;
  tel: string; // radio telephony designator
  body: string;
  belly: string;
  tail: string;
  accent: string;
  /** livery style used by the procedural painter */
  style: 'stripe' | 'swoosh' | 'belly' | 'tailonly' | 'nose';
  cargo?: boolean;
}

export const AIRLINES: Record<string, Airline> = {
  BYL: { code: 'BYL', name: 'Bayline', tel: 'Bayline', body: '#f4f6f8', belly: '#0e6f7a', tail: '#0e7c86', accent: '#f2b134', style: 'belly' },
  CDA: { code: 'CDA', name: 'Cascadia Airways', tel: 'Cascadia', body: '#f6f7f9', belly: '#cfd6de', tail: '#1f4e3d', accent: '#8cc63f', style: 'swoosh' },
  SWD: { code: 'SWD', name: 'Sunward', tel: 'Sunward', body: '#ffffff', belly: '#ffffff', tail: '#f26a21', accent: '#ffc20e', style: 'stripe' },
  PCR: { code: 'PCR', name: 'Pacific Crest', tel: 'Crest', body: '#f2f4f7', belly: '#1b2a4a', tail: '#1b2a4a', accent: '#c8102e', style: 'belly' },
  MRX: { code: 'MRX', name: 'Meridian Air', tel: 'Meridian', body: '#fafafa', belly: '#dcd6ea', tail: '#5b2a86', accent: '#e0b0ff', style: 'swoosh' },
  AUP: { code: 'AUP', name: 'Aurora Pacific', tel: 'Aurora', body: '#f5f7f6', belly: '#2d6a4f', tail: '#2d6a4f', accent: '#95d5b2', style: 'nose' },
  IHX: { code: 'IHX', name: 'Island Hopper', tel: 'Hopper', body: '#ffffff', belly: '#ffffff', tail: '#c1121f', accent: '#7b2cbf', style: 'tailonly' },
  KMN: { code: 'KMN', name: 'Kaimana Airlines', tel: 'Kaimana', body: '#ffffff', belly: '#1565c0', tail: '#1565c0', accent: '#00b4d8', style: 'stripe' },
  SMX: { code: 'SMX', name: 'Summit Express', tel: 'Summit', body: '#f8f9fa', belly: '#adb5bd', tail: '#003f88', accent: '#00a6fb', style: 'stripe' },
  RDX: { code: 'RDX', name: 'Ridgeline', tel: 'Ridgeline', body: '#ffffff', belly: '#e9ecef', tail: '#386641', accent: '#a7c957', style: 'tailonly' },
  OSX: { code: 'OSX', name: 'Orient Star', tel: 'Orient Star', body: '#ffffff', belly: '#ffffff', tail: '#b5121b', accent: '#e9c46a', style: 'tailonly' },
  TSX: { code: 'TSX', name: 'Tasman Air', tel: 'Tasman', body: '#1d1d1f', belly: '#1d1d1f', tail: '#1d1d1f', accent: '#e5e5e5', style: 'tailonly' },
  NSX: { code: 'NSX', name: 'Nordsky', tel: 'Nordsky', body: '#ffffff', belly: '#0b3954', tail: '#0b3954', accent: '#bfd7ea', style: 'belly' },
  CLX: { code: 'CLX', name: 'Celestial', tel: 'Celestial', body: '#f9f6ef', belly: '#c9a227', tail: '#14213d', accent: '#c9a227', style: 'swoosh' },
  FWY: { code: 'FWY', name: 'Freightway', tel: 'Freightway', body: '#e9ecef', belly: '#6c757d', tail: '#ff7f11', accent: '#262626', style: 'stripe', cargo: true },
};

export interface GaTemplate {
  type: string;
  prefix: string; // spoken manufacturer prefix
}
