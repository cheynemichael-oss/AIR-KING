// The heads-up layer over the tower view: who is calling, the selected
// aircraft with the clearances you can give it, the radio transcript, and a
// few view controls. Everything works by tapping.

import './hud.css';
import * as THREE from 'three';
import type { Command, Flight, Sim, SimEvent } from '../sim/sim';
import { BIRD } from '../sim/wildlife';
import type { AirportConfig } from '../data/airports';
import type { LookMode } from './look';
import type { GyroState } from './gyro';
import { NM } from '../core/math';
import { POS_COLOR, POS_NAME, awaiting, clockText, escapeHtml, statusOf, typeWake, waitColor } from './format';

export interface HudCallbacks {
  select(f: Flight | null): void;
  issue(f: Flight, id: string): boolean;
  look(f: Flight): void;
  /** turn the view toward a spot on the field (birds) */
  lookAtSpot(x: number, z: number, alt: number): void;
  toggleConsole(): void;
  openScreen(name: 'strips' | 'radar' | 'info'): void;
  cycleZoom(): void;
  setSpeed(s: number): void;
  toggleVoice(): void;
  toggleLabels(): void;
  toggleGyro(): void;
  pause(): void;
  tap(): void;
}

export interface HudState {
  selected: Flight | null;
  mode: LookMode;
  zoom: number;
  speed: number;
  voice: boolean;
  labels: boolean;
  /** null when this device has no motion sensors to offer */
  gyro: GyroState | null;
  clockMs: number;
  /** looking through the binoculars */
  binoculars: boolean;
  camera: THREE.PerspectiveCamera;
  anchor: (f: Flight, out: THREE.Vector3) => boolean;
}

export const ICON = {
  crown: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18 5 7l4.5 4.5L12 5l2.5 6.5L19 7l2 11z" fill="currentColor"/><rect x="3" y="19" width="18" height="2.2" rx="1" fill="currentColor"/></svg>',
  pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor"/><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor"/></svg>',
  voiceOn: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
  voiceOff: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="m16 9 6 6m0-6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  binoculars: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="7" cy="15" r="4" stroke="currentColor" stroke-width="2" fill="none"/><circle cx="17" cy="15" r="4" stroke="currentColor" stroke-width="2" fill="none"/><path d="M5 11 7 5h3v6M19 11l-2-6h-3v6M10 13h4" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/></svg>',
  console: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2" stroke="currentColor" stroke-width="2" fill="none"/><path d="M8 20h8M12 16v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  window: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18 6 6h12l3 12z" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/><path d="M12 6v12M4.5 12h15" stroke="currentColor" stroke-width="1.6"/></svg>',
  eye: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" stroke="currentColor" stroke-width="2" fill="none"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',
  strips: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="4.5" rx="1" stroke="currentColor" stroke-width="1.8" fill="none"/><rect x="3" y="10" width="18" height="4.5" rx="1" stroke="currentColor" stroke-width="1.8" fill="none"/><rect x="3" y="16" width="18" height="4.5" rx="1" stroke="currentColor" stroke-width="1.8" fill="none"/></svg>',
  radar: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8" fill="none"/><circle cx="12" cy="12" r="4.5" stroke="currentColor" stroke-width="1.4" fill="none"/><path d="M12 12 18 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="16" cy="15" r="1.5" fill="currentColor"/></svg>',
  surface: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17 21 7" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M6 21V11h6" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M14 4l2 3-3 1z" fill="currentColor"/></svg>',
  tag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12V4h8l10 10-8 8z" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/><circle cx="7.5" cy="8.5" r="1.6" fill="currentColor"/></svg>',
  close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
  warn: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2 20h20z" fill="currentColor"/><path d="M12 9v5M12 16.5v.5" stroke="#111" stroke-width="2.2" stroke-linecap="round"/></svg>',
  bird: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 9c3-1 6 0 8.5 3C12 9 15 6.5 22 7c-4.5 1.6-7.4 4.6-8.6 9.5h-2.6C9.6 12.6 6.6 10 2 9z" fill="currentColor"/></svg>',
  stop: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 2.5h8L21.5 8v8L16 21.5H8L2.5 16V8z" fill="currentColor"/><path d="M7.5 12h9" stroke="#111" stroke-width="2.6" stroke-linecap="round"/></svg>',
  closed: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="2" width="6" height="20" rx="1" fill="currentColor" opacity=".45"/><path d="m5 7 14 10M19 7 5 17" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
  gyro: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8.5" y="4" width="7" height="13" rx="1.6" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M11 14.5h2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M4.5 9.5a8.5 8.5 0 0 0 3 9M19.5 9.5a8.5 8.5 0 0 1-3 9" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="m5.6 19.4 2-.9-.5-2.1M18.4 19.4l-2-.9.5-2.1" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};

export class Hud {
  readonly el: HTMLDivElement;
  private q = <T extends HTMLElement>(sel: string) => this.el.querySelector(sel) as T;
  private chipsEl: HTMLElement;
  private cardEl: HTMLElement;
  private transcriptEl: HTMLElement;
  private toastsEl: HTMLElement;
  private tagsEl: HTMLElement;
  private chipEls = new Map<number, HTMLButtonElement>();
  private opsEl: HTMLElement;
  private opsEls = new Map<string, HTMLElement>();
  private moreEl: HTMLDivElement | null = null;
  private cardSig = '';
  private cardFlight: Flight | null = null;
  private cardStatus: HTMLElement | null = null;
  private cardSubs = new Map<string, HTMLElement>();
  private armed: { id: string; until: number } | null = null;
  private tick = 0;
  private tagPool: HTMLDivElement[] = [];
  private v = new THREE.Vector3();
  private lastScore = 0;
  private opsTick = 1;

  constructor(root: HTMLElement, private sim: Sim, private cfg: AirportConfig, private cb: HudCallbacks) {
    const el = document.createElement('div');
    el.className = 'hud';
    const posBadges = (['CD', 'GND', 'TWR'] as const)
      .map((p) => `<i class="pos${sim.isPlayer(p) ? ' mine' : ''}" style="--c:${POS_COLOR[p]}" title="${POS_NAME[p]} ${sim.isPlayer(p) ? '(you)' : '(crew)'}">${p === 'TWR' ? 'LC' : p}</i>`)
      .join('');
    el.innerHTML = `
      <div class="binos"></div>
      <div class="tags"></div>
      <header class="top">
        <div class="brand">
          <span class="crown">${ICON.crown}</span>
          <span class="apt"><b>${escapeHtml(cfg.iata)}</b><span class="facility">${escapeHtml(cfg.facility)} Tower</span></span>
          <span class="posbar">${posBadges}</span>
        </div>
        <div class="shift">
          <span class="clock">--:--</span>
          <span class="bar"><i></i></span>
          <span class="left"></span>
        </div>
        <div class="ctrls">
          <span class="score" title="Score">${ICON.crown}<b>0</b></span>
          <button class="btn speed" title="Simulation speed">1×</button>
          <button class="btn voice" title="Radio voices">${ICON.voiceOn}</button>
          <button class="btn pause" title="Pause">${ICON.pause}</button>
        </div>
      </header>
      <div class="chips" aria-live="polite"><div class="ops"></div></div>
      <div class="side">
        <button class="btn big view" title="Look at the console">${ICON.console}<span>Console</span></button>
        <button class="btn big zoom free-only" title="Binoculars">${ICON.binoculars}<span>1×</span></button>
        <button class="btn big labels free-only" title="Aircraft labels">${ICON.tag}<span>Tags</span></button>
        <button class="btn big gyro free-only hidden" title="Gyro look: turn your phone to look around">${ICON.gyro}<span>Gyro</span></button>
        <button class="btn big scr cab-only" data-scr="strips" title="Flight strips">${ICON.strips}<span>Strips</span></button>
        <button class="btn big scr cab-only" data-scr="radar" title="Radar">${ICON.radar}<span>Radar</span></button>
        <button class="btn big scr cab-only" data-scr="info" title="Surface map">${ICON.surface}<span>Surface</span></button>
      </div>
      <div class="bottom">
        <div class="transcript"></div>
        <div class="card hidden"></div>
      </div>
      <div class="toasts"></div>
    `;
    root.appendChild(el);
    this.el = el;
    this.chipsEl = this.q('.chips');
    this.opsEl = this.q('.ops');
    this.cardEl = this.q('.card');
    this.transcriptEl = this.q('.transcript');
    this.toastsEl = this.q('.toasts');
    this.tagsEl = this.q('.tags');

    const on = (sel: string, fn: () => void) =>
      this.q(sel).addEventListener('click', (e) => {
        e.stopPropagation();
        cb.tap();
        fn();
      });
    on('.pause', () => cb.pause());
    on('.voice', () => cb.toggleVoice());
    on('.speed', () => {
      const s = Number(this.q('.speed').dataset.speed ?? 1);
      cb.setSpeed(s >= 4 ? 1 : s * 2);
    });
    on('.view', () => cb.toggleConsole());
    on('.zoom', () => cb.cycleZoom());
    on('.labels', () => cb.toggleLabels());
    on('.gyro', () => cb.toggleGyro());
    this.el.querySelectorAll<HTMLElement>('.scr').forEach((b) =>
      b.addEventListener('click', (e) => {
        e.stopPropagation();
        cb.tap();
        cb.openScreen(b.dataset.scr as 'strips' | 'radar' | 'info');
      }),
    );
    this.chipsEl.addEventListener('click', (e) => {
      const chip = (e.target as HTMLElement).closest('.chip') as HTMLElement | null;
      if (!chip) return;
      e.stopPropagation();
      cb.tap();
      if (chip.dataset.flock) {
        // birds: the first tap sends the patrol, after that it shows you them
        const fl = this.sim.wildlife.hazards().find((x) => x.id === Number(chip.dataset.flock));
        if (!fl) return;
        if (!fl.dispatched && this.canDispatch() && this.sim.wildlife.dispatch(fl, true)) {
          this.opsTick = 1;
          return;
        }
        cb.lookAtSpot(fl.x, fl.z, fl.alt);
        return;
      }
      const f = this.sim.flights.find((x) => x.id === Number(chip.dataset.id));
      if (!f) return;
      if (this.sim.selected === f) cb.look(f);
      else cb.select(f);
    });
    this.cardEl.addEventListener('click', (e) => {
      const t = e.target as HTMLElement;
      const f = this.cardFlight;
      if (!f) return;
      e.stopPropagation();
      const b = t.closest('button') as HTMLButtonElement | null;
      if (!b) return;
      if (b.classList.contains('close')) {
        cb.tap();
        cb.select(null);
        return;
      }
      if (b.classList.contains('look')) {
        cb.tap();
        cb.look(f);
        return;
      }
      const id = b.dataset.cmd;
      if (!id) return;
      const c = this.sim.commands(f).find((x) => x.id === id);
      if (!c) return;
      // with assist on, an unsafe instruction needs a second, deliberate tap
      if (c.warn && !(this.armed && this.armed.id === id && performance.now() < this.armed.until)) {
        this.armed = { id, until: performance.now() + 3500 };
        cb.tap();
        this.cardSig = '';
        return;
      }
      this.armed = null;
      if (cb.issue(f, id)) this.cardSig = '';
    });
    // keep taps on the HUD from reaching the 3D view
    for (const sel of ['.top', '.chips', '.side', '.card']) this.q(sel).addEventListener('pointerdown', (e) => e.stopPropagation());
  }

  // ------------------------------------------------------------------ per frame

  update(dt: number, s: HudState) {
    this.tick += dt;
    const sim = this.sim;
    // top bar
    if (this.tick > 0.25) {
      this.tick = 0;
      this.q('.clock').textContent = `${clockText(s.clockMs, this.cfg.utcOffset)}`;
      const left = Math.max(0, sim.shiftEnd - sim.time);
      this.q('.left').textContent = `${Math.floor(left / 60)}:${String(Math.floor(left % 60)).padStart(2, '0')} left`;
      (this.q('.bar i') as HTMLElement).style.width = `${Math.min(100, (sim.time / sim.shiftEnd) * 100).toFixed(1)}%`;
      this.updateChipTimers();
    }
    const pts = Math.round(sim.score.points);
    if (pts !== this.lastScore) {
      this.lastScore = pts;
      this.q('.score b').textContent = pts.toLocaleString('en-US');
    }
    const sp = this.q('.speed');
    if (sp.dataset.speed !== String(s.speed)) {
      sp.dataset.speed = String(s.speed);
      sp.textContent = `${s.speed}×`;
      sp.classList.toggle('on', s.speed > 1);
    }
    const vb = this.q('.voice');
    if (vb.dataset.on !== String(s.voice)) {
      vb.dataset.on = String(s.voice);
      vb.innerHTML = s.voice ? ICON.voiceOn : ICON.voiceOff;
    }
    const view = this.q('.view');
    const inCab = s.mode !== 'free';
    if (view.dataset.mode !== String(inCab)) {
      view.dataset.mode = String(inCab);
      view.innerHTML = inCab ? `${ICON.window}<span>Windows</span>` : `${ICON.console}<span>Console</span>`;
    }
    const zb = this.q('.zoom');
    const zt = `${Math.abs(s.zoom - Math.round(s.zoom)) < 0.05 ? Math.round(s.zoom) : s.zoom.toFixed(1)}×`;
    if (zb.dataset.z !== zt) {
      zb.dataset.z = zt;
      zb.innerHTML = `${ICON.binoculars}<span>${zt}</span>`;
      zb.classList.toggle('on', s.zoom > 1.01);
    }
    this.q('.labels').classList.toggle('on', s.labels);
    const gb = this.q('.gyro');
    gb.classList.toggle('hidden', s.gyro === null);
    gb.classList.toggle('on', s.gyro === 'on');
    gb.classList.toggle('pending', s.gyro === 'pending');
    this.el.classList.toggle('incab', inCab);
    this.el.classList.toggle('zoomed', s.binoculars);
    this.el.classList.toggle('focus', s.mode === 'focus');

    this.opsTick += dt;
    if (this.opsTick > 0.25) {
      this.opsTick = 0;
      this.updateOps();
    }
    this.updateChips(s.selected);
    this.updateCard(s.selected);
    this.updateTags(s);
  }

  /** Local control (or ground) can call airport operations for the birds. */
  private canDispatch() {
    return this.sim.isPlayer('TWR') || this.sim.isPlayer('GND');
  }

  /** Field status above the request chips: a ground stop, closed runways, a
   *  VIP on the way, and birds (a bird chip is a button: send the patrol). */
  private updateOps() {
    const sim = this.sim;
    const t = sim.time;
    const mmss = (sec: number) => {
      const s = Math.max(0, Math.ceil(sec));
      return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    };
    const items: { key: string; cls: string; icon: string; title: string; sub: string; right: string; flock?: number }[] = [];
    const vip = sim.vip;
    if (vip) {
      const b = vip.brief();
      const toLand = b.tLand - t;
      if (vip.stage === 'stopped') {
        items.push({ key: 'vip-stop', cls: 'flag stop', icon: ICON.stop, title: 'Ground stop', sub: `Until ${b.cs} is clear of ${b.runway}`, right: toLand > 0 ? mmss(toLand) : 'LDG' });
      } else if ((vip.stage === 'scheduled' || vip.stage === 'warned') && toLand < 900) {
        const sub = vip.stage === 'warned' ? `Ground stop in ${mmss(b.tStop - t)}` : `Lands ${b.runway} · ${b.tel}`;
        items.push({ key: 'vip', cls: 'flag vip', icon: ICON.crown, title: `VIP · ${b.cs}`, sub, right: mmss(toLand) });
      }
    }
    for (const [r] of sim.wildlife.closures) {
      const c = sim.wildlife.closed(r);
      if (!c) continue;
      items.push({ key: `rwy-${r.ref}`, cls: 'flag closed', icon: ICON.closed, title: `RWY ${r.ref} closed`, sub: c.sweep ? 'Ops sweeping the runway' : c.why, right: mmss(c.until - t) });
    }
    for (const fl of sim.wildlife.hazards()) {
      const info = BIRD[fl.kind];
      const patrol = sim.wildlife.vehicles.find((v) => v.flock === fl);
      const sub =
        fl.state === 'scatter' ? 'Moving off'
        : patrol?.state === 'hazing' ? 'Patrol moving them on'
        : fl.dispatched ? 'Patrol on the way'
        : this.canDispatch() ? 'Tap to send the patrol'
        : 'Crew is calling ops';
      const [rwy, ...place] = fl.short.split(' ');
      const kind = info.word.replace(/^Canada /, '');
      items.push({
        key: `bird-${fl.id}`,
        cls: `chip bird${!fl.dispatched && this.canDispatch() && fl.state !== 'scatter' ? ' act' : ''}`,
        icon: ICON.bird,
        title: `${kind[0].toUpperCase()}${kind.slice(1)} · ${rwy}`,
        sub: `${place.join(' ')[0]?.toUpperCase() ?? ''}${place.join(' ').slice(1)} · ${sub[0].toLowerCase()}${sub.slice(1)}`,
        right: mmss(t - fl.t0),
        flock: fl.id,
      });
    }
    const keep = new Set(items.map((i) => i.key));
    for (const [k, el] of this.opsEls) {
      if (keep.has(k)) continue;
      el.remove();
      this.opsEls.delete(k);
    }
    let prev: Element | null = null;
    for (const it of items) {
      let el = this.opsEls.get(it.key);
      if (!el) {
        el = document.createElement(it.flock !== undefined ? 'button' : 'div');
        el.innerHTML = `<i class="ico">${it.icon}</i><span class="who"><b></b><small></small></span><span class="t"></span>`;
        if (it.flock !== undefined) el.dataset.flock = String(it.flock);
        this.opsEls.set(it.key, el);
      }
      if (el.className !== it.cls) el.className = it.cls;
      const b = el.querySelector('b')!, sm = el.querySelector('small')!, rt = el.querySelector('.t')!;
      if (b.textContent !== it.title) b.textContent = it.title;
      if (sm.textContent !== it.sub) sm.textContent = it.sub;
      if (rt.textContent !== it.right) rt.textContent = it.right;
      const want: Element | null = prev ? prev.nextElementSibling : this.opsEl.firstElementChild;
      if (want !== el) this.opsEl.insertBefore(el, want);
      prev = el;
    }
  }

  /** Request chips, patched in place so a tap that is in progress never
   *  lands on an element that was just replaced. */
  private updateChips(selected: Flight | null) {
    const reqs = this.sim.requests();
    // as many as fit beside the transcript: fewer on a landscape phone, and
    // fewer again while field status flags take the top of the column
    const H = window.innerHeight;
    const room = window.innerWidth <= 480 ? 4 : H < 430 ? 3 : H < 560 ? 4 : 7;
    const shown = reqs.slice(0, Math.max(2, room - Math.min(2, this.opsEl.childElementCount)));
    const keep = new Set(shown.map((f) => f.id));
    for (const [id, el] of this.chipEls) {
      if (keep.has(id)) continue;
      el.remove();
      this.chipEls.delete(id);
    }
    let prev: Element | null = null;
    for (const f of shown) {
      const r = f.req!;
      let el = this.chipEls.get(f.id);
      if (!el) {
        el = document.createElement('button');
        el.className = 'chip';
        el.dataset.id = String(f.id);
        el.innerHTML = '<i class="pos"></i><span class="who"><b></b><small></small></span><span class="wait"></span>';
        this.chipEls.set(f.id, el);
      }
      const key = `${r.pos}|${r.label}|${r.t0}`;
      if (el.dataset.key !== key) {
        el.dataset.key = key;
        el.style.setProperty('--c', POS_COLOR[r.pos]);
        (el.querySelector('.pos') as HTMLElement).textContent = r.pos === 'TWR' ? 'LC' : r.pos;
        (el.querySelector('b') as HTMLElement).textContent = f.cs;
        (el.querySelector('small') as HTMLElement).textContent = r.label;
        (el.querySelector('.wait') as HTMLElement).dataset.t0 = String(r.t0);
      }
      el.classList.toggle('sel', f === selected);
      const want: Element | null = prev ? prev.nextElementSibling : this.opsEl.nextElementSibling;
      if (want !== el) this.chipsEl.insertBefore(el, want);
      prev = el;
    }
    const extra = reqs.length - shown.length;
    if (extra > 0) {
      if (!this.moreEl) {
        this.moreEl = document.createElement('div');
        this.moreEl.className = 'more';
      }
      this.moreEl.textContent = `+${extra} more calling`;
      if (this.moreEl.parentElement !== this.chipsEl || this.moreEl.nextElementSibling) this.chipsEl.appendChild(this.moreEl);
    } else if (this.moreEl?.parentElement) this.moreEl.remove();
    this.updateChipTimers();
  }

  private updateChipTimers() {
    const now = this.sim.time;
    this.chipsEl.querySelectorAll<HTMLElement>('.wait').forEach((w) => {
      const sec = Math.max(0, now - Number(w.dataset.t0));
      const t = `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, '0')}`;
      if (w.textContent !== t) w.textContent = t;
      w.style.color = waitColor(sec);
    });
  }

  /** The selected aircraft. The buttons are rebuilt only when the set of
   *  instructions changes; live text (distances, wake timers) is patched in
   *  place so the buttons under a finger stay the same elements. */
  private updateCard(f: Flight | null) {
    if (!f) {
      if (this.cardFlight) {
        this.cardFlight = null;
        this.cardEl.classList.add('hidden');
        this.cardSig = '';
      }
      return;
    }
    const cmds = this.sim.commands(f);
    const armedId = this.armed && performance.now() < this.armed.until ? this.armed.id : '';
    const status = statusOf(f);
    const mine = cmds.filter((c) => this.sim.isPlayer(c.pos));
    const extra = !f.onGround && f.stage !== 'climb' ? ` · ${(f.distThr / NM).toFixed(1)} NM` : '';
    const sig = `${f.id}|${f.stage}|${f.freq}|${f.emergency ? 'E' : ''}|${armedId}|${f.stand?.ref ?? ''}|${f.rwyEnd?.id ?? ''}|${cmds.map((c) => `${c.id}:${c.pos}:${c.label}:${c.primary ? 1 : 0}${c.danger ? 1 : 0}${c.warn ? 1 : 0}`).join(',')}`;
    if (sig !== this.cardSig) {
      this.cardSig = sig;
      this.cardFlight = f;
      this.cardEl.classList.remove('hidden');
      const stand = f.stand ? (f.stand.kind === 'gate' ? `Gate ${f.stand.ref}` : 'Ramp') : '';
      const rwy = f.rwyEnd ? `RWY ${f.rwyEnd.id}` : '';
      const route = (f.isDep ? [escapeHtml(f.other), stand, rwy] : [`from ${escapeHtml(f.other)}`, rwy, stand]).filter(Boolean).join(' · ');
      const crew = cmds.length && !mine.length ? cmds[0].pos : null;
      this.cardEl.innerHTML = `
        <div class="head">
          <div class="id">
            <b>${escapeHtml(f.cs)}</b>
            ${f.vip ? '<span class="badge vip">VIP</span>' : ''}${f.emergency ? '<span class="badge emer">EMERGENCY</span>' : ''}
            <span class="tw">${typeWake(f)}</span>
            <span class="freq" style="--c:${POS_COLOR[f.freq] ?? '#5d6b79'}">${f.freq === 'TWR' ? 'LC' : f.freq}</span>
          </div>
          <div class="route">${f.isDep ? 'Departure' : 'Arrival'} · ${route}</div>
          <div class="status"></div>
          <button class="btn look" title="Look at it">${ICON.eye}</button>
          <button class="btn close" title="Deselect">${ICON.close}</button>
        </div>
        <div class="cmds">
          ${mine.map((c) => this.cmdButton(c, armedId === c.id)).join('')}
          ${crew ? `<div class="crewnote">${POS_NAME[crew] ?? crew} is worked by your crew</div>` : ''}
          ${!cmds.length ? `<div class="crewnote">${awaiting(this.sim, f) ? '' : 'Nothing to issue right now'}</div>` : ''}
        </div>`;
      this.cardStatus = this.cardEl.querySelector('.status');
      this.cardSubs.clear();
      this.cardEl.querySelectorAll<HTMLElement>('.cmd').forEach((b) => this.cardSubs.set(b.dataset.cmd!, b.querySelector('small')!));
    }
    // live text
    const st = `${escapeHtml(status)}${extra}${f.airline ? ` · <span class="tel">“${escapeHtml(f.tel.text)}”</span>` : ''}`;
    if (this.cardStatus && this.cardStatus.dataset.v !== st) {
      this.cardStatus.dataset.v = st;
      this.cardStatus.innerHTML = st;
    }
    for (const c of mine) {
      const el = this.cardSubs.get(c.id);
      if (!el) continue;
      const sub = this.cmdSub(c, armedId === c.id);
      if (el.dataset.v !== sub) {
        el.dataset.v = sub;
        el.innerHTML = sub;
      }
    }
  }

  private cmdSub(c: Command, armed: boolean) {
    return armed ? 'Tap again to confirm' : c.warn ? `${ICON.warn}${escapeHtml(c.warn)}` : escapeHtml(c.sub ?? '');
  }

  private cmdButton(c: Command, armed: boolean) {
    const cls = ['cmd', c.primary ? 'primary' : '', c.danger ? 'danger' : '', c.warn ? 'warn' : '', armed ? 'armed' : ''].join(' ');
    return `<button class="${cls}" data-cmd="${c.id}" style="--c:${POS_COLOR[c.pos]}"><b>${escapeHtml(c.label)}</b><small></small></button>`;
  }

  /** Labels over the aircraft in the 3D view. */
  private updateTags(s: HudState) {
    const show = s.mode === 'free';
    const cands: { f: Flight; x: number; y: number; pri: number; sel: boolean; wants: boolean }[] = [];
    if (show) {
      const cam = s.camera;
      const W = window.innerWidth, H = window.innerHeight;
      for (const f of this.sim.flights) {
        const sel = f === s.selected;
        if (!sel && !s.labels) continue;
        if (!sel && (f.stage === 'static' || f.stage === 'parked' || f.stage === 'gone' || (f.stage === 'arrived' && !awaiting(this.sim, f)))) continue;
        if (!s.anchor(f, this.v)) continue;
        const d = this.v.distanceTo(cam.position);
        const v = this.v.project(cam);
        if (v.z > 1 || v.x < -1.05 || v.x > 1.05 || v.y < -1.05 || v.y > 1.05) continue;
        const wants = !!awaiting(this.sim, f);
        cands.push({ f, x: ((v.x + 1) / 2) * W, y: ((1 - v.y) / 2) * H, pri: (sel ? 0 : wants ? 1e6 : 2e6) + d, sel, wants });
      }
    }
    // declutter: nearer and more important labels win; others step up on a
    // longer leader, and quiet ones that still collide are left out
    cands.sort((a, b) => a.pri - b.pri);
    const placed: { x: number; y: number }[] = [];
    let n = 0;
    for (const c of cands) {
      let lift = -1;
      for (const k of [0, 30, 60]) {
        const y = c.y - k;
        if (!placed.some((p) => Math.abs(p.x - c.x) < 112 && Math.abs(p.y - y) < 29)) {
          lift = k;
          break;
        }
      }
      if (lift < 0) {
        if (!c.sel && !c.wants) continue;
        lift = 0;
      }
      placed.push({ x: c.x, y: c.y - lift });
      const f = c.f;
      const el = this.tagPool[n] ?? this.newTag();
      n++;
      const key = `${f.cs}|${c.sel}|${c.wants}|${statusOf(f)}|${f.emergency}`;
      if (el.dataset.k !== key) {
        el.dataset.k = key;
        el.className = `tag${c.sel ? ' sel' : ''}${c.wants ? ' wants' : ''}${f.isDep ? ' dep' : ' arr'}${f.vip ? ' vip' : ''}${f.emergency ? ' emer' : ''}`;
        el.innerHTML = `<b>${escapeHtml(f.cs)}</b><small>${escapeHtml(statusOf(f))}</small>`;
      }
      el.dataset.id = String(f.id);
      el.style.setProperty('--lead', `${lift}px`);
      el.style.transform = `translate(${c.x}px, ${c.y - lift}px)`;
      el.style.display = '';
      if (n >= 48) break;
    }
    for (let i = n; i < this.tagPool.length; i++) this.tagPool[i].style.display = 'none';
  }

  private newTag() {
    const el = document.createElement('div');
    el.className = 'tag';
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const f = this.sim.flights.find((x) => x.id === Number(el.dataset.id));
      if (f) {
        this.cb.tap();
        this.cb.select(f);
      }
    });
    el.addEventListener('pointerdown', (e) => e.stopPropagation());
    this.tagsEl.appendChild(el);
    this.tagPool.push(el);
    return el;
  }

  // ------------------------------------------------------------------ events

  event(ev: SimEvent) {
    if (ev.type === 'radio') this.radioLine(ev);
    else if (ev.type === 'alert') this.toast(ev.level, ev.text);
    else if (ev.type === 'score' && Math.abs(ev.delta) >= 1) this.scorePop(ev.delta, ev.reason);
  }

  private radioLine(ev: SimEvent & { type: 'radio' }) {
    // you hear your own frequencies and the people in the cab
    // (cab callouts are spoken and already shown as alerts)
    const mine = ev.who !== 'crew' && ev.pos !== 'OFF' && ev.pos !== 'APP' && ev.pos !== 'DEP' && this.sim.isPlayer(ev.pos);
    if (!mine) return;
    const line = document.createElement('div');
    const who = ev.who === 'crew' ? 'Cab' : ev.who === 'atc' ? (ev.player ? 'AIR KING' : `${ev.pos} (crew)`) : ev.flight?.cs ?? 'Pilot';
    line.className = `line ${ev.who}${ev.player ? ' you' : ''}`;
    const p = ev.pos === 'TWR' ? 'LC' : ev.pos;
    line.innerHTML = `${ev.pos !== 'OFF' ? `<i class="pos" style="--c:${POS_COLOR[ev.pos] ?? '#5d6b79'}">${p}</i>` : ''}<b>${escapeHtml(who)}</b> ${escapeHtml(ev.text)}`;
    this.transcriptEl.appendChild(line);
    while (this.transcriptEl.children.length > 4) this.transcriptEl.firstElementChild!.remove();
    setTimeout(() => line.classList.add('old'), 14000);
  }

  toast(level: string, text: string) {
    const t = document.createElement('div');
    t.className = `toast ${level}`;
    t.innerHTML = `${level === 'bad' || level === 'warn' ? ICON.warn : ''}<span>${escapeHtml(text)}</span>`;
    this.toastsEl.appendChild(t);
    while (this.toastsEl.children.length > 3) this.toastsEl.firstElementChild!.remove();
    setTimeout(() => {
      t.classList.add('out');
      setTimeout(() => t.remove(), 500);
    }, level === 'bad' ? 6000 : 4000);
  }

  private scorePop(delta: number, reason: string) {
    const p = document.createElement('div');
    p.className = `pop ${delta > 0 ? 'plus' : 'minus'}`;
    p.textContent = `${delta > 0 ? '+' : ''}${Math.round(delta)} ${reason}`;
    this.q('.ctrls').appendChild(p);
    setTimeout(() => p.remove(), 2200);
  }

  dispose() {
    this.el.remove();
  }
}
