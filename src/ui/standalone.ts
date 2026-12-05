// The game's own public page. Shown inside another app's viewer (an iframe,
// as in the Claude app), the browser keeps the phone's motion sensors away
// from the game, so gyro look sends players to the page itself instead.

export const PUBLIC_URL = 'https://cheynemichael-oss.github.io/AIR-KING/';

/** The public address as people would type it. */
export const PUBLIC_HOST = PUBLIC_URL.replace(/^https:\/\//, '').replace(/\/$/, '');

/** Running inside another page or app viewer rather than on its own page? */
export function inFrame(): boolean {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

function ios(): boolean {
  const ua = navigator.userAgent;
  return /iPhone|iPad|iPod/i.test(ua) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(ua));
}

/** A button-styled link that opens the game on its own page, in a new tab. */
export function openOutLink(icon = ''): string {
  return `<a class="open-out" href="${PUBLIC_URL}" target="_blank" rel="noopener">${icon}<span>Open in ${ios() ? 'Safari' : 'browser'}</span></a>`;
}

/** Why gyro look can't work in a viewer, and what to do instead. */
export function framedGyroNote(): string {
  return `Gyro look can’t work inside this app’s preview, which keeps the phone’s motion sensors from the game. Tap Open in ${ios() ? 'Safari' : 'browser'} to play it there (${PUBLIC_HOST}), then turn Gyro look on.`;
}
