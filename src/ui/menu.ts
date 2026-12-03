// Menus around a shift: the title with the three assignments and shift
// options, the loading screen, the position relief briefing, pause and results.

import './menu.css';
import { AIRPORT_CONFIGS, type AirportConfig, type Difficulty } from '../data/airports';
import type { GameResult, GameSettings } from '../game';
import type { Pos } from '../sim/sim';
import { ICON } from './hud';
import { POS_COLOR, escapeHtml, zuluText } from './format';

const LEVEL: Record<Difficulty, { label: string; color: string }> = {
  easy: { label: 'EASY', color: '#3ddc84' },
  medium: { label: 'MEDIUM', color: '#ffb020' },
  hard: { label: 'HARD', color: '#ff5a5f' },
};

export type Best = Partial<Record<string, { crowns: number; points: number }>>;

/**
 * The gyro look switch as the menus see it: `set` must be called straight
 * from the tap, and resolves with a message to show when it could not turn on.
 */
export interface GyroSwitch {
  supported: boolean;
  set(on: boolean): Promise<string | null>;
}

const GYRO_HINT = 'Turn your phone to look around. Swiping still works.';

/** Wire an On/Off segment to the gyro switch, with a line for its status. */
function wireGyro(sg: HTMLElement, note: HTMLElement | null, gyro: GyroSwitch, set: (on: boolean) => void, hint = GYRO_HINT) {
  let busy = false;
  sg.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest('button') as HTMLButtonElement | null;
    if (!b || busy) return;
    busy = true;
    const on = b.dataset.v === 'on';
    const mark = (v: boolean) => sg.querySelectorAll<HTMLButtonElement>('button').forEach((x) => x.classList.toggle('on', (x.dataset.v === 'on') === v));
    mark(on);
    if (note) note.textContent = on ? 'Checking the motion sensors…' : hint;
    // called inside the tap, so iOS can show its motion permission prompt
    void gyro.set(on).then((msg) => {
      busy = false;
      const ok = on && !msg;
      mark(ok);
      set(ok);
      if (note) note.textContent = msg ?? hint;
    });
  });
}

const ATTRIBUTION = [
  'Map data © OpenStreetMap contributors (ODbL), via Overture Maps Foundation',
  'Buildings: Overture Maps Foundation (OpenStreetMap, Esri Community Maps, Microsoft, Google Open Buildings)',
  'Runways: OurAirports (public domain)',
  'Elevation: AWS Terrain Tiles (USGS, NASA SRTM, GMTED, ETOPO1)',
  'Imagery: USGS The National Map / USDA NAIP (public domain)',
];

export function crownRow(n: number, of = 5) {
  return `<span class="crowns">${Array.from({ length: of }, (_, i) => ICON.crown.replace('<svg', `<svg class="${i < n ? 'on' : ''}" style="animation-delay:${0.15 + i * 0.12}s"`)).join('')}</span>`;
}

function seg<T extends string | number>(name: string, opts: { v: T; label: string }[], cur: T) {
  return `<div class="seg" data-name="${name}">${opts.map((o) => `<button type="button" data-v="${o.v}" class="${o.v === cur ? 'on' : ''}">${o.label}</button>`).join('')}</div>`;
}

function runwaysText(cfg: AirportConfig) {
  const rw = new Set([...cfg.arrRunways, ...cfg.depRunways]);
  return [...rw].join(' · ');
}

/** A night skyline with a control tower and twinkling airfield lights. */
function skyline() {
  let dots = '';
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 70; i++) {
    const x = rnd() * 100;
    const y = 78 + rnd() * 18;
    const c = rnd() < 0.2 ? 'g' : rnd() < 0.08 ? 'r' : '';
    dots += `<i class="${c}" style="left:${x.toFixed(2)}%;top:${y.toFixed(2)}%;opacity:${(0.4 + rnd() * 0.6).toFixed(2)}"></i>`;
  }
  return `
    <svg class="skyline" viewBox="0 0 1600 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="sk-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1a27" stop-opacity="0"/><stop offset="1" stop-color="#05080c"/></linearGradient>
      </defs>
      <path d="M0 330 L120 322 L180 300 L230 318 L330 310 L420 285 L470 300 L560 296 L640 312 L760 304 L860 318 L1000 306 L1100 290 L1180 300 L1300 296 L1420 312 L1600 300 L1600 400 L0 400Z" fill="#081019"/>
      <g fill="#060c13">
        <rect x="1080" y="150" width="34" height="170"/>
        <path d="M1050 120 L1144 120 L1136 152 L1058 152Z"/>
        <rect x="1060" y="104" width="74" height="18" fill="#0f2233"/>
        <rect x="1094" y="78" width="6" height="28"/>
      </g>
      <rect x="1062" y="124" width="70" height="20" fill="#f2b134" opacity="0.18"/>
      <circle cx="1097" cy="76" r="3" fill="#ff5a5f"><animate attributeName="opacity" values="1;0.2;1" dur="1.6s" repeatCount="indefinite"/></circle>
      <rect x="0" y="300" width="1600" height="100" fill="url(#sk-g)"/>
    </svg>
    <div class="lights" aria-hidden="true" style="position:fixed;inset:0;pointer-events:none;z-index:-1">${dots}</div>`;
}

// ============================================================================ title

export function titleScreen(settings: Omit<GameSettings, 'seed'>, best: Best, onStart: (s: Omit<GameSettings, 'seed'>) => void, gyro?: GyroSwitch): HTMLElement {
  const s = { ...settings, positions: [...settings.positions] };
  const el = document.createElement('div');
  el.className = 'screen title-bg';
  const card = (d: Difficulty) => {
    const c = AIRPORT_CONFIGS[d];
    const b = best[c.icao];
    return `<button type="button" class="acard${s.difficulty === d ? ' sel' : ''}" data-d="${d}" style="--c:${LEVEL[d].color}">
      <span class="lvl">${LEVEL[d].label}</span>
      <div class="code"><b>${c.iata}</b><span>${c.icao}</span></div>
      <h3>${escapeHtml(c.name)}</h3>
      <div class="city">${escapeHtml(c.city)}</div>
      <div class="facts"><span>${c.hub}</span><span>RWY ${runwaysText(c)}</span><span>${c.rate} mvts/hr</span><span>Cab ${c.towerHeightM} m</span></div>
      <p>${escapeHtml(c.blurb)}</p>
      <div class="best">${b ? `Best ${crownRow(b.crowns)} <span style="margin-left:6px">${b.points.toLocaleString('en-US')} pts</span>` : 'Not yet worked'}</div>
    </button>`;
  };
  el.innerHTML = `
    ${skyline()}
    <div class="wrap">
      <div class="mark">
        ${ICON.crown}
        <h1>AIR KING</h1>
        <p>The controller they send when a tower needs its best. Work the cab at real airports: clearance, ground and local, the way it is really done.</p>
      </div>
      <div class="section-h"><h2>Assignment</h2></div>
      <div class="cards">${card('easy')}${card('medium')}${card('hard')}</div>
      <div class="section-h" style="margin-top:20px"><h2>Shift</h2></div>
      <div class="options">
        <div class="opt"><label>Time of day</label>${seg('timeOfDay', [{ v: 'morning', label: 'Morning' }, { v: 'afternoon', label: 'Day' }, { v: 'sunset', label: 'Sunset' }, { v: 'night', label: 'Night' }], s.timeOfDay)}</div>
        <div class="opt"><label>Shift length · minutes</label>${seg('shiftMinutes', [{ v: 10, label: '10' }, { v: 20, label: '20' }, { v: 30, label: '30' }, { v: 45, label: '45' }], s.shiftMinutes)}</div>
        <div class="opt"><label>Your positions</label>
          <div class="seg multi" data-name="positions">
            ${(['CD', 'GND', 'TWR'] as Pos[]).map((p) => `<button type="button" data-v="${p}" style="--c:${POS_COLOR[p]}" class="${s.positions.includes(p) ? 'on' : ''}">${p === 'TWR' ? 'Local' : p === 'GND' ? 'Ground' : 'Clearance'}</button>`).join('')}
          </div>
          <small>Your crew works the positions you leave.</small>
        </div>
        <div class="opt"><label>Safety assist</label>${seg('assist', [{ v: 'on', label: 'On' }, { v: 'off', label: 'Off' }], s.assist ? 'on' : 'off')}<small>Flags an unsafe clearance before you give it.</small></div>
        <div class="opt"><label>Readback errors</label>${seg('readbackErrors', [{ v: 'on', label: 'On' }, { v: 'off', label: 'Off' }], s.readbackErrors ? 'on' : 'off')}<small>Pilots sometimes read back wrong. Catch it.</small></div>
        <div class="opt"><label>Radio voices</label>${seg('voice', [{ v: 'on', label: 'On' }, { v: 'off', label: 'Subtitles' }], s.voice ? 'on' : 'off')}</div>
        <div class="opt"><label>Graphics</label>${seg('quality', [{ v: 'low', label: 'Low' }, { v: 'medium', label: 'Medium' }, { v: 'high', label: 'High' }, { v: 'ultra', label: 'Ultra' }], s.quality)}</div>
        ${gyro?.supported ? `<div class="opt"><label>Gyro look</label>${seg('gyro', [{ v: 'off', label: 'Off' }, { v: 'on', label: 'On' }], s.gyro ? 'on' : 'off')}<small class="gyro-note">${GYRO_HINT}</small></div>` : ''}
      </div>
      <div class="go"><button type="button" class="btn-gold start">${ICON.crown}<span>Start shift</span></button></div>
      <div class="credits">${ATTRIBUTION.map(escapeHtml).join(' · ')}</div>
    </div>`;

  el.querySelectorAll<HTMLButtonElement>('.acard').forEach((b) =>
    b.addEventListener('click', () => {
      s.difficulty = b.dataset.d as Difficulty;
      el.querySelectorAll('.acard').forEach((x) => x.classList.toggle('sel', x === b));
      // a sensible split of work for the size of the airport
      const def = AIRPORT_CONFIGS[s.difficulty].defaultCrewPositions;
      s.positions = (['CD', 'GND', 'TWR'] as Pos[]).filter((p) => !def.includes(p));
      el.querySelectorAll<HTMLButtonElement>('[data-name="positions"] button').forEach((x) => x.classList.toggle('on', s.positions.includes(x.dataset.v as Pos)));
    }),
  );
  el.querySelectorAll<HTMLElement>('.seg').forEach((sg) => {
    const name = sg.dataset.name!;
    if (name === 'gyro') {
      if (gyro) wireGyro(sg, el.querySelector('.gyro-note'), gyro, (on) => (s.gyro = on));
      return;
    }
    sg.addEventListener('click', (e) => {
      const b = (e.target as HTMLElement).closest('button') as HTMLButtonElement | null;
      if (!b) return;
      const v = b.dataset.v!;
      if (name === 'positions') {
        const p = v as Pos;
        const has = s.positions.includes(p);
        if (has && s.positions.length === 1) return; // somebody has to work
        s.positions = has ? s.positions.filter((x) => x !== p) : [...s.positions, p];
        b.classList.toggle('on', !has);
        return;
      }
      sg.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b));
      if (name === 'timeOfDay') s.timeOfDay = v as GameSettings['timeOfDay'];
      else if (name === 'shiftMinutes') s.shiftMinutes = Number(v);
      else if (name === 'assist') s.assist = v === 'on';
      else if (name === 'readbackErrors') s.readbackErrors = v === 'on';
      else if (name === 'voice') s.voice = v === 'on';
      else if (name === 'quality') s.quality = v as GameSettings['quality'];
    });
  });
  el.querySelector('.start')!.addEventListener('click', () => onStart(s));
  return el;
}

// ============================================================================ loading

const TIPS = [
  'A departure needs <b>three</b> things from you: an IFR clearance, a push or taxi, and a takeoff clearance.',
  'Every runway crossing needs an explicit clearance. Aircraft <b>hold short</b> until they get one.',
  'Line up and wait lets you have the next departure ready on the runway the moment the last one rolls.',
  'Wake turbulence: after a heavy departs, a following departure needs two minutes or the right spacing.',
  'Look down at your console for the radar, strips and surface map. Tap a screen to lean in.',
  'Listen to readbacks. A wrong squawk or altitude read back and not corrected is on you.',
  'Switch departures to Departure promptly once airborne, before they get far from the field.',
];

export function loadingScreen(cfg: AirportConfig) {
  const el = document.createElement('div');
  el.className = 'screen title-bg';
  el.innerHTML = `
    ${skyline()}
    <div class="loading">
      <div class="mark">${ICON.crown}<h1 style="font-size:clamp(30px,7vw,52px)">AIR KING</h1></div>
      <div class="apt">${escapeHtml(cfg.name)}</div>
      <div class="sub">${escapeHtml(cfg.city)} · ${cfg.icao}</div>
      <div class="prog"><i></i></div>
      <div class="what">Contacting the tower…</div>
      <div class="tip">${TIPS[Math.floor(Math.random() * TIPS.length)]}</div>
      <div class="err"></div>
    </div>`;
  return {
    el,
    set(k: number, label: string) {
      (el.querySelector('.prog i') as HTMLElement).style.width = `${Math.round(k * 100)}%`;
      el.querySelector('.what')!.textContent = label;
    },
    error(msg: string) {
      el.querySelector('.err')!.textContent = msg;
      el.querySelector('.what')!.textContent = 'Could not open this airport.';
    },
  };
}

// ============================================================================ briefing

export interface BriefingInfo {
  clockMs: number;
  departures: number;
  arrivals: number;
  crew: { name: string; position: string }[];
}

export function briefingScreen(cfg: AirportConfig, s: GameSettings, info: BriefingInfo, onGo: () => void): HTMLElement {
  const el = document.createElement('div');
  el.className = 'screen dim';
  const phon: Record<string, string> = { A: 'ALFA', B: 'BRAVO', C: 'CHARLIE', D: 'DELTA', E: 'ECHO', F: 'FOXTROT', G: 'GOLF', H: 'HOTEL', I: 'INDIA', J: 'JULIETT', K: 'KILO', L: 'LIMA', M: 'MIKE', N: 'NOVEMBER', O: 'OSCAR', P: 'PAPA', Q: 'QUEBEC', R: 'ROMEO', S: 'SIERRA', T: 'TANGO', U: 'UNIFORM', V: 'VICTOR', W: 'WHISKEY', X: 'XRAY', Y: 'YANKEE', Z: 'ZULU' };
  const w = cfg.wind;
  const atis = `<b>${cfg.facility.toUpperCase()} INFORMATION ${phon[cfg.atis] ?? cfg.atis}</b>. ${zuluText(info.clockMs).replace('Z', ' ZULU')}. WIND ${String(w.dir).padStart(3, '0')} AT ${w.kt}${w.gust ? ` GUST ${w.gust}` : ''}. VISIBILITY 10. ${cfg.sky.toUpperCase()}. TEMPERATURE ${cfg.tempC}, DEWPOINT ${cfg.dewC}. ALTIMETER ${cfg.altimeter.toFixed(2)}. ILS RUNWAY ${cfg.arrRunways.join(' AND ')} APPROACH IN USE. DEPARTING RUNWAY ${cfg.depRunways.join(' AND ')}. ADVISE ON INITIAL CONTACT YOU HAVE INFORMATION ${phon[cfg.atis] ?? cfg.atis}.`;
  const posName = (p: string) => (p === 'TWR' ? 'Local' : p === 'GND' ? 'Ground' : p === 'CD' ? 'Clearance' : p);
  el.innerHTML = `
    <div class="dialog">
      <div class="kicker">Position relief briefing</div>
      <h2>${escapeHtml(cfg.facility)} Tower · ${cfg.icao}</h2>
      <p class="lead">${escapeHtml(cfg.name)}. Equipment: STARS tower display, ASDE-X surface surveillance and electronic strips are all in service.</p>
      <div class="atis">${atis}</div>
      <div class="brief-grid">
        <div><h4>Runways</h4>Arrivals ${cfg.arrRunways.join(', ')}<br>Departures ${cfg.depRunways.join(', ')}</div>
        <div><h4>You are working</h4>${s.positions.map((p) => `<i class="pos" style="--c:${POS_COLOR[p]}">${p === 'TWR' ? 'LC' : p}</i>${posName(p)}`).join('<br>')}</div>
        <div><h4>Traffic</h4>${info.departures} departures on the board<br>${info.arrivals} arrivals inbound</div>
        <div><h4>Crew</h4>${info.crew.map((c) => `${escapeHtml(c.name)} · ${escapeHtml(posName(c.position))}`).join('<br>') || 'Just you'}</div>
      </div>
      <ul class="howto">
        <li><span class="n">1</span><span><b>Calls appear on the left.</b> Tap one to select that aircraft.</span></li>
        <li><span class="n">2</span><span><b>Tap a clearance</b> on the aircraft card to transmit it. Amber means it is not safe yet; tap twice to insist.</span></li>
        <li><span class="n">3</span><span><b>Swipe to look around.</b> Look down, or tap <b>Console</b>, for radar, strips and the surface map. Tap a screen to lean in; tap a target or a strip to select it.</span></li>
        <li><span class="n">4</span><span><b>Binoculars</b> bring distant traffic close. Tap an aircraft out of the window to select it.</span></li>
        <li><span class="n">5</span><span><b>Listen to readbacks.</b> If a pilot reads one back wrong, tap <b>Correct readback</b>.</span></li>
      </ul>
      <div class="actions"><button type="button" class="btn-gold go-btn">${ICON.crown}<span>I have the position</span></button></div>
    </div>`;
  el.querySelector('.go-btn')!.addEventListener('click', onGo);
  return el;
}

// ============================================================================ pause

export interface PauseHandlers {
  resume(): void;
  end(): void;
  quit(): void;
  voice(on: boolean): void;
  labels(on: boolean): void;
  gyro?: GyroSwitch;
}

export function pauseScreen(s: GameSettings, h: PauseHandlers): HTMLElement {
  const el = document.createElement('div');
  el.className = 'screen dim';
  el.innerHTML = `
    <div class="dialog" style="width:min(460px,100%)">
      <div class="kicker">Paused</div>
      <h2>Break in the cab</h2>
      <div class="pause-list">
        <div class="row"><span>Radio voices</span>${seg('voice', [{ v: 'on', label: 'On' }, { v: 'off', label: 'Off' }], s.voice ? 'on' : 'off')}</div>
        <div class="row"><span>Aircraft tags</span>${seg('labels', [{ v: 'on', label: 'On' }, { v: 'off', label: 'Off' }], s.labels ? 'on' : 'off')}</div>
        ${h.gyro?.supported ? `<div class="row"><span>Gyro look</span>${seg('gyro', [{ v: 'off', label: 'Off' }, { v: 'on', label: 'On' }], s.gyro ? 'on' : 'off')}</div><p class="gyro-note"></p>` : ''}
      </div>
      <div class="actions">
        <button type="button" class="btn-ghost quit">Quit to menu</button>
        <button type="button" class="btn-ghost end">End shift</button>
        <button type="button" class="btn-gold resume"><span>Resume</span></button>
      </div>
    </div>`;
  el.querySelectorAll<HTMLElement>('.seg').forEach((sg) => {
    if (sg.dataset.name === 'gyro') {
      // the pause menu is short on a landscape phone: a note only to explain
      if (h.gyro) wireGyro(sg, el.querySelector('.gyro-note'), h.gyro, () => {}, '');
      return;
    }
    sg.addEventListener('click', (e) => {
      const b = (e.target as HTMLElement).closest('button') as HTMLButtonElement | null;
      if (!b) return;
      sg.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b));
      const on = b.dataset.v === 'on';
      if (sg.dataset.name === 'voice') h.voice(on);
      else h.labels(on);
    });
  });
  el.querySelector('.resume')!.addEventListener('click', () => h.resume());
  el.querySelector('.end')!.addEventListener('click', () => h.end());
  el.querySelector('.quit')!.addEventListener('click', () => h.quit());
  return el;
}

// ============================================================================ results

const VERDICT = [
  '',
  'The supervisor wants a word. Study the incidents and go again.',
  'A rough shift. Safety first: review what went wrong.',
  'A solid shift with a couple of things to tighten up.',
  'Sharp work. Any facility would be proud of that shift.',
  'Flawless. They will talk about this shift in the break room for years.',
];

export interface ResultHandlers {
  again(): void;
  next(): void;
  menu(): void;
}

export function resultsScreen(r: GameResult, isBest: boolean, h: ResultHandlers): HTMLElement {
  const el = document.createElement('div');
  el.className = 'screen dim results';
  const s = r.score;
  const avg = s.responses.length ? s.responses.reduce((a, b) => a + b, 0) / s.responses.length : 0;
  const fmtT = (t: number) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
  const next = r.cfg.difficulty === 'easy' ? 'medium' : r.cfg.difficulty === 'medium' ? 'hard' : null;
  el.innerHTML = `
    <div class="dialog">
      <div class="kicker">${r.completed ? 'Shift complete' : 'Shift ended'} · ${r.cfg.icao}</div>
      <h2>${escapeHtml(r.cfg.facility)} Tower</h2>
      ${crownRow(r.crowns)}
      <div class="verdict">${VERDICT[r.crowns]}${isBest ? ' <b style="color:var(--gold-2)">New best!</b>' : ''}</div>
      <div class="stats">
        <div><b>${Math.round(s.points).toLocaleString('en-US')}</b><span>points</span></div>
        <div><b>${s.departures}</b><span>departures</span></div>
        <div><b>${s.arrivals}</b><span>arrivals</span></div>
        <div><b>${avg ? avg.toFixed(0) + ' s' : '—'}</b><span>avg response</span></div>
        <div><b>${s.goArounds}</b><span>go-arounds</span></div>
        <div><b>${s.readbackCatches}/${s.readbackCatches + s.readbackMisses}</b><span>readbacks caught</span></div>
      </div>
      ${s.incidents.length
        ? `<ul class="incidents">${s.incidents.map((i) => `<li><span><b>${escapeHtml(i.kind)}</b> · ${escapeHtml(i.text)}</span><span class="t">${fmtT(i.t)} · −${i.points}</span></li>`).join('')}</ul>`
        : '<div class="clean">No incidents. Every clearance was safe.</div>'}
      <div class="actions">
        <button type="button" class="btn-ghost menu">Menu</button>
        <button type="button" class="btn-ghost again">Work it again</button>
        ${next ? `<button type="button" class="btn-gold next"><span>Next: ${AIRPORT_CONFIGS[next].shortName}</span></button>` : ''}
      </div>
    </div>`;
  el.querySelector('.menu')!.addEventListener('click', () => h.menu());
  el.querySelector('.again')!.addEventListener('click', () => h.again());
  el.querySelector('.next')?.addEventListener('click', () => h.next());
  return el;
}
