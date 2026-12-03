// FAA radiotelephony helpers (JO 7110.65 chapter 2-4). Every transmission is
// built twice: a readable subtitle ("Runway 22R, cleared for takeoff") and the
// spoken form used for text-to-speech ("runway two two right, cleared for takeoff").

const DIGIT = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'niner'];
const TEENS = ['ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const ALPHA: Record<string, string> = {
  A: 'alpha', B: 'bravo', C: 'charlie', D: 'delta', E: 'echo', F: 'foxtrot', G: 'golf', H: 'hotel', I: 'india',
  J: 'juliett', K: 'kilo', L: 'lima', M: 'mike', N: 'november', O: 'oscar', P: 'papa', Q: 'quebec', R: 'romeo',
  S: 'sierra', T: 'tango', U: 'uniform', V: 'victor', W: 'whiskey', X: 'x-ray', Y: 'yankee', Z: 'zulu',
};

export const phonetic = (c: string) => ALPHA[c.toUpperCase()] ?? c;

/** Digit-by-digit ("four five one two"). */
export function digits(s: string | number): string {
  return String(s)
    .split('')
    .map((c) => (c >= '0' && c <= '9' ? DIGIT[+c] : c === '.' ? 'point' : /[A-Za-z]/.test(c) ? phonetic(c) : ''))
    .filter(Boolean)
    .join(' ');
}

function twoDigit(n: number): string {
  if (n < 10) return DIGIT[n] === 'niner' ? 'nine' : DIGIT[n];
  if (n < 20) return TEENS[n - 10];
  const t = Math.floor(n / 10);
  const u = n % 10;
  return u ? `${TENS[t]}-${DIGIT[u] === 'niner' ? 'nine' : DIGIT[u]}` : TENS[t];
}

/** Airline flight numbers in group form: 1423 -> "fourteen twenty-three", 88 -> "eighty-eight", 205 -> "two zero five". */
export function flightNumber(n: number): string {
  if (n < 100) return twoDigit(n);
  if (n < 1000) {
    const h = Math.floor(n / 100);
    const r = n % 100;
    if (r === 0) return `${twoDigit(h)} hundred`;
    if (r < 10) return `${DIGIT[h]} zero ${DIGIT[r]}`;
    return `${DIGIT[h]} ${twoDigit(r)}`;
  }
  const hi = Math.floor(n / 100);
  const lo = n % 100;
  if (lo === 0) return `${twoDigit(hi)} hundred`;
  if (lo < 10) return `${twoDigit(hi)} zero ${DIGIT[lo]}`;
  return `${twoDigit(hi)} ${twoDigit(lo)}`;
}

/** "22R" -> "two two right" */
export function runway(id: string): string {
  const m = id.match(/^(\d+)([LCR]?)$/);
  if (!m) return id;
  const side = m[2] === 'L' ? ' left' : m[2] === 'R' ? ' right' : m[2] === 'C' ? ' center' : '';
  return digits(m[1]) + side;
}

/** Heading in whole degrees, always three digits. */
export function heading(deg: number): string {
  let d = Math.round(deg) % 360;
  if (d <= 0) d += 360;
  return digits(String(d).padStart(3, '0'));
}
export const headingText = (deg: number) => {
  let d = Math.round(deg) % 360;
  if (d <= 0) d += 360;
  return String(d).padStart(3, '0');
};

/** Altitudes below 18,000 ft: "two thousand five hundred". */
export function altitude(ft: number): string {
  if (ft >= 18000) return `flight level ${digits(Math.round(ft / 100))}`;
  const th = Math.floor(ft / 1000);
  const hu = Math.round((ft % 1000) / 100);
  const parts: string[] = [];
  if (th) parts.push(`${th >= 10 ? digits(th) : DIGIT[th]} thousand`);
  if (hu) parts.push(`${DIGIT[hu]} hundred`);
  return parts.join(' ') || 'zero';
}
export const altitudeText = (ft: number) => (ft >= 18000 ? `FL${Math.round(ft / 100)}` : ft.toLocaleString('en-US'));

export const frequency = (f: string) => digits(f.replace(/0+$/, '').replace(/\.$/, '.0'));

export function wind(dir: number, kt: number, gust?: number): { text: string; say: string } {
  if (kt < 3) return { text: 'wind calm', say: 'wind calm' };
  const d = String(Math.round(dir / 10) * 10 || 360).padStart(3, '0');
  const g = gust ? ` gust ${gust}` : '';
  return {
    text: `wind ${d} at ${kt}${g}`,
    say: `wind ${digits(d)} at ${digits(kt)}${gust ? ` gust ${digits(gust)}` : ''}`,
  };
}

export const altimeter = (inHg: number) => {
  const s = inHg.toFixed(2).replace('.', '');
  return { text: `altimeter ${s}`, say: `altimeter ${digits(s)}` };
};

/** Compass word for a direction (radians, aviation). */
export function compass(h: number): string {
  const names = ['north', 'northeast', 'east', 'southeast', 'south', 'southwest', 'west', 'northwest'];
  const i = Math.round(((h * 180) / Math.PI / 45 + 8) % 8) % 8;
  return names[i];
}

/** Taxiway names in a route: ['B', 'P', 'Z'] -> "Bravo, Papa, Zulu" */
export function taxiways(names: string[]): string {
  return names.map((n) => n.split('').map((c) => (/[A-Z]/i.test(c) ? phonetic(c) : DIGIT[+c] ?? c)).join(' ')).map(cap).join(', ');
}

export const cap = (s: string) => (s ? s[0].toUpperCase() + s.slice(1) : s);

/** A transmission: subtitle text + TTS text. */
export interface Tx {
  text: string;
  say: string;
}

/** Join fragments into one transmission. */
export function tx(...parts: (Tx | string | null | undefined | false)[]): Tx {
  const t: string[] = [];
  const s: string[] = [];
  for (const p of parts) {
    if (!p) continue;
    if (typeof p === 'string') {
      t.push(p);
      s.push(p);
    } else {
      t.push(p.text);
      s.push(p.say);
    }
  }
  return { text: cap(t.join(', ').replace(/ ,/g, ',')) + '.', say: s.join(', ') };
}
