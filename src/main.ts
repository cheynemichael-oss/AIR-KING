import './styles.css';
import { detectQuality } from './render/pipeline';
import { AIRPORT_CONFIGS, type Difficulty } from './data/airports';
import { Game, gyroRefusal, type GameResult, type GameSettings } from './game';
import { CabAudio } from './ui/audio';
import { GyroLook } from './ui/gyro';
import { briefingScreen, loadingScreen, pauseScreen, resultsScreen, titleScreen, type Best, type GyroSwitch } from './ui/menu';

// The app shell: title -> loading -> briefing -> shift -> results.

type Settings = Omit<GameSettings, 'seed'>;

const store = {
  get<T>(k: string, def: T): T {
    try {
      const v = localStorage.getItem(k);
      return v ? { ...def, ...JSON.parse(v) } : def;
    } catch {
      return def;
    }
  },
  set(k: string, v: unknown) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch {
      /* private mode: settings just are not remembered */
    }
  },
};

const DEFAULTS: Settings = {
  difficulty: 'easy',
  timeOfDay: 'afternoon',
  shiftMinutes: 20,
  positions: ['CD', 'GND', 'TWR'],
  assist: true,
  readbackErrors: true,
  quality: detectQuality(),
  voice: true,
  labels: true,
  gyro: false,
  invertLook: false,
  traffic: 'normal',
  weather: 'sunny',
  vipChance: 25,
  taxiPaths: 'all',
  gateLabels: true,
};

/** Settings saved by an older build: fill in or convert what changed. */
function migrate(s: Settings): Settings {
  const tp = s.taxiPaths as unknown;
  if (tp === true) s.taxiPaths = 'all';
  else if (tp === false) s.taxiPaths = 'off';
  else if (tp !== 'off' && tp !== 'selected' && tp !== 'all') s.taxiPaths = 'all';
  if (!['light', 'normal', 'busy', 'holiday'].includes(s.traffic)) s.traffic = 'normal';
  if (!['sunny', 'cloudy', 'rainy', 'dynamic'].includes(s.weather)) s.weather = 'sunny';
  if (!['morning', 'afternoon', 'sunset', 'night'].includes(s.timeOfDay)) s.timeOfDay = 'afternoon';
  if (typeof s.invertLook !== 'boolean') s.invertLook = false;
  if (typeof s.gateLabels !== 'boolean') s.gateLabels = true;
  if (s.vipChance !== 'random' && !(typeof s.vipChance === 'number' && s.vipChance >= 0 && s.vipChance <= 100)) s.vipChance = 25;
  return s;
}

class App {
  private ui = document.getElementById('ui')!;
  private audio = new CabAudio();
  private game: Game | null = null;
  private overlay: HTMLElement | null = null;
  private settings: Settings = migrate(store.get('airking.settings', DEFAULTS));
  private best: Best = store.get<Best>('airking.best', {});
  /** phone motion look; lives across shifts so iOS asks only once */
  private gyro = new GyroLook();
  /** the menus' gyro switch: remembers the choice, explains a refusal */
  private gyroSwitch: GyroSwitch = {
    supported: this.gyro.supported,
    set: (on) => {
      if (!on) {
        this.gyro.disable();
        this.saveGyro(false);
        return Promise.resolve(null);
      }
      return this.gyro.enable().then((r) => {
        this.saveGyro(r === 'on');
        return r === 'on' ? null : gyroRefusal(r);
      });
    },
  };

  constructor() {
    const params = new URLSearchParams(location.search);
    // deep links for testing: ?d=hard&t=night&auto=1
    const d = params.get('d') as Difficulty | null;
    if (d && AIRPORT_CONFIGS[d]) this.settings.difficulty = d;
    const t = params.get('t') === 'day' ? 'afternoon' : params.get('t');
    if (t === 'morning' || t === 'afternoon' || t === 'sunset' || t === 'night') this.settings.timeOfDay = t;
    const q = params.get('q');
    if (q) this.settings.quality = q as Settings['quality'];
    const w = params.get('w');
    if (w === 'sunny' || w === 'cloudy' || w === 'rainy' || w === 'dynamic') this.settings.weather = w;
    const tr = params.get('tr');
    if (tr === 'light' || tr === 'normal' || tr === 'busy' || tr === 'holiday') this.settings.traffic = tr;
    const vip = params.get('vip');
    if (vip) this.settings.vipChance = vip === 'random' ? 'random' : Math.max(0, Math.min(100, Number(vip) || 0));
    if (params.get('auto')) void this.start(this.settings, Number(params.get('seed') ?? 0) || undefined, params.get('brief') !== '0');
    else this.title();
  }

  private show(el: HTMLElement) {
    const old = this.overlay;
    if (old) {
      old.classList.add('out');
      setTimeout(() => old.remove(), 300);
    }
    this.overlay = el;
    document.body.appendChild(el);
  }

  private hide() {
    const old = this.overlay;
    this.overlay = null;
    if (old) {
      old.classList.add('out');
      setTimeout(() => old.remove(), 300);
    }
  }

  title() {
    this.show(titleScreen(this.settings, this.best, (s) => void this.start(s), this.gyroSwitch));
  }

  private saveGyro(on: boolean) {
    this.settings.gyro = on;
    if (this.game) this.game.settings.gyro = on;
    store.set('airking.settings', this.settings);
  }

  async start(s: Settings, seed = Math.floor(Math.random() * 1e6), brief = true) {
    this.settings = s;
    store.set('airking.settings', s);
    // the tap on "Start" is the gesture that lets us make sound
    this.audio.unlock();
    if ('speechSynthesis' in window && s.voice) {
      const u = new SpeechSynthesisUtterance(' ');
      u.volume = 0;
      speechSynthesis.speak(u);
    }
    const cfg = AIRPORT_CONFIGS[s.difficulty];
    const load = loadingScreen(cfg);
    this.show(load.el);
    this.disposeGame();
    // a fresh canvas for every shift
    const old = document.getElementById('view')!;
    const canvas = old.cloneNode(false) as HTMLCanvasElement;
    old.replaceWith(canvas);
    try {
      const game = await Game.create(canvas, this.ui, { ...s, seed }, this.audio, this.gyro, (k, label) => load.set(k, label));
      this.game = game;
      (window as unknown as Record<string, unknown>).__game = game;
      game.onPause = () => this.pause();
      game.onGyroChange = (on) => this.saveGyro(on);
      const go = () => {
        this.audio.unlock();
        this.hide();
        game.start((r) => this.results(r));
      };
      if (brief) this.show(briefingScreen(cfg, game.settings, game.briefing(), go));
      else go();
    } catch (e) {
      console.error(e);
      const msg = String((e as Error)?.message ?? e);
      load.error(
        /webgl/i.test(msg)
          ? 'This browser could not start 3D graphics (WebGL). Turn on hardware acceleration in its settings, or try another browser, then start the shift again.'
          : msg,
      );
      setTimeout(() => this.title(), 9000);
    }
  }

  private pause() {
    const g = this.game;
    if (!g) return;
    g.settings.gyro = this.gyro.state === 'on';
    this.show(
      pauseScreen(g.settings, {
        resume: () => {
          this.hide();
          g.resume();
        },
        end: () => {
          this.hide();
          g.finish(false);
        },
        quit: () => {
          this.disposeGame();
          this.title();
        },
        voice: (on) => {
          g.setVoice(on);
          this.settings.voice = on;
          store.set('airking.settings', this.settings);
        },
        labels: (on) => {
          g.settings.labels = on;
          this.settings.labels = on;
          store.set('airking.settings', this.settings);
        },
        view: (k, v) => {
          g.setView(k, v);
          (this.settings as unknown as Record<string, unknown>)[k] = v;
          store.set('airking.settings', this.settings);
        },
        gyro: this.gyroSwitch,
      }),
    );
  }

  private results(r: GameResult) {
    const key = r.cfg.icao;
    const prev = this.best[key];
    const pts = Math.round(r.score.points);
    const isBest = !prev || r.crowns > prev.crowns || (r.crowns === prev.crowns && pts > prev.points);
    if (isBest && r.completed) {
      this.best[key] = { crowns: r.crowns, points: pts };
      store.set('airking.best', this.best);
    }
    this.show(
      resultsScreen(r, isBest && r.completed, {
        again: () => void this.start(this.settings),
        next: () => {
          const next: Difficulty = r.cfg.difficulty === 'easy' ? 'medium' : 'hard';
          const def = AIRPORT_CONFIGS[next].defaultCrewPositions;
          void this.start({ ...this.settings, difficulty: next, positions: this.settings.positions.filter((p) => !def.includes(p)).length ? this.settings.positions.filter((p) => !def.includes(p)) : ['TWR'] });
        },
        menu: () => {
          this.disposeGame();
          this.title();
        },
      }),
    );
  }

  private disposeGame() {
    if (!this.game) return;
    this.game.dispose();
    this.game = null;
  }
}

new App();
