import { VOICES } from "../data/voices";
import { AUDIO_FILES, assetUrl } from "./assets";
import type { EndingId, GameSettings, SceneId } from "./types";

type SfxName = "bell" | "heartbeat" | "scare" | "acquire";

export type BgmTrack = "game" | "hi";

/**
 * 标题页、新游戏序页与五种结局使用用户提供的《Hi》配乐；真正的馆内调查
 * 继续使用原曲《扭曲的梦境》。这个函数是唯一的选曲规则，方便单元测试。
 */
export function bgmTrackFor(context: { inGame: boolean; ending: EndingId | null; intro: boolean }): BgmTrack {
  if (!context.inGame) return "hi";
  if (context.ending) return "hi";
  if (context.intro) return "hi";
  return "game";
}

const SFX_GAIN: Record<SfxName, number> = {
  bell: 0.82,
  heartbeat: 0.5,
  scare: 1,
  acquire: 0.7,
};

const RAIN_SCENES = new Set<SceneId>(["gate", "corridor", "basement", "floor3", "roof"]);

class AudioDirector {
  private bgm: HTMLAudioElement | null = null;
  private bgmTrack: BgmTrack | null = null;
  private rain: HTMLAudioElement | null = null;
  private voice: HTMLAudioElement | null = null;
  private voiceFade: ReturnType<typeof setInterval> | null = null;
  private bgmFade: ReturnType<typeof setInterval> | null = null;
  private oneShots = new Set<HTMLAudioElement>();
  private pending: (() => void)[] = [];
  private settings: GameSettings | null = null;
  private inGame = false;
  private introActive = false;
  private scene: SceneId = "gate";
  private ending: EndingId | null = null;
  private duckReasons = new Set<string>();
  private ctx: AudioContext | null = null;

  /** 先由 App 写入设置，再按屏幕/场景同步。 */
  setSettings(settings: GameSettings): void {
    const prev = this.settings;
    this.settings = settings;
    if (!prev) return;
    if (settings.voice && !prev.voice) {
      // 不自动重播上一句；下一句对白照常出声。
    }
    if (!settings.voice) this.stopVoice();
    if (!settings.sfx) {
      this.rain?.pause();
      for (const a of this.oneShots) {
        try {
          a.pause();
        } catch {
          // ignore
        }
      }
    } else if (this.inGame) {
      this.syncRain();
    }
    this.syncBgm();
    this.applyRainVolume();
  }

  setScreen(inGame: boolean): void {
    const was = this.inGame;
    this.inGame = inGame;
    if (!inGame) {
      this.stopRain();
      this.stopVoice();
    } else if (!was) {
      this.syncRain();
    }
    this.syncBgm();
  }

  /** 序页在 state.screen 上属于 game，但配乐仍应与标题页一致。 */
  setIntro(active: boolean): void {
    this.introActive = active;
    this.syncBgm();
  }

  setScene(scene: SceneId): void {
    this.scene = scene;
    this.syncRain();
  }

  setEnding(ending: EndingId | null): void {
    this.ending = ending;
    if (ending) {
      this.inGame = true;
      if (ending === "E3") this.startRain();
      else this.stopRain();
      if (ending === "E5") {
        // 让楼里的声音先停一拍；E5 的惊呼由 EndingScreen 触发。
        this.duckReasons.add("ending-scare");
        this.applyBgmVolume(400);
      } else {
        this.duckReasons.delete("ending-scare");
      }
    } else {
      this.duckReasons.delete("ending-scare");
      this.syncRain();
    }
    this.syncBgm();
  }

  unlock(): void {
    const tasks = this.pending.splice(0, this.pending.length);
    for (const task of tasks) {
      try {
        task();
      } catch {
        // ignore
      }
    }
    try {
      if (this.ctx?.state === "suspended") void this.ctx.resume();
    } catch {
      // ignore
    }
  }

  private enabled(): boolean {
    return Boolean(this.settings?.sfx);
  }

  private tryPlay(audio: HTMLAudioElement, retry?: () => void): void {
    try {
      const p = audio.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {
          if (retry) this.pending.push(retry);
        });
      }
    } catch {
      if (retry) this.pending.push(retry);
    }
  }

  private ensureBgm(track: BgmTrack): HTMLAudioElement | null {
    if (typeof Audio === "undefined") return null;
    if (!this.bgm) {
      this.bgm = new Audio();
      this.bgm.loop = true;
      this.bgm.preload = "auto";
      this.bgm.volume = 0;
    }
    if (this.bgmTrack !== track) {
      this.clearBgmFade();
      try {
        this.bgm.pause();
      } catch {
        // ignore
      }
      this.bgmTrack = track;
      this.bgm.src = assetUrl(track === "hi" ? AUDIO_FILES.bgmHi : AUDIO_FILES.bgm);
      this.bgm.volume = 0;
      try {
        this.bgm.load();
      } catch {
        // ignore
      }
    }
    return this.bgm;
  }

  private bgmTarget(): number {
    const s = this.settings;
    if (!s || !s.music) return 0;
    const base = s.musicVolume * 0.55;
    const duck = this.duckReasons.size > 0 ? 0.45 : 1;
    return Math.max(0, Math.min(1, base * duck));
  }

  /** 根据当前界面（标题 / 序页 / 调查 / 结局）选曲并同步播放；同一首不会重启。 */
  private syncBgm(): void {
    if (!this.settings) return;
    const track = bgmTrackFor({ inGame: this.inGame, ending: this.ending, intro: this.introActive });
    if (!this.settings.music) {
      if (this.bgm) this.fadeBgmTo(0, 160);
      return;
    }
    const audio = this.ensureBgm(track);
    if (!audio) return;
    if (audio.paused) {
      audio.volume = 0;
      this.fadeBgmTo(this.bgmTarget(), 700);
      this.tryPlay(audio, () => this.syncBgm());
    } else {
      this.applyBgmVolume(180);
    }
  }

  private applyBgmVolume(ms = 200): void {
    if (this.bgm && !this.bgm.paused) this.fadeBgmTo(this.bgmTarget(), ms);
  }

  private fadeBgmTo(target: number, ms: number): void {
    const audio = this.bgm;
    if (!audio) return;
    this.clearBgmFade();
    const steps = Math.max(1, Math.round(ms / 24));
    let i = 0;
    const from = audio.volume;
    this.bgmFade = setInterval(() => {
      i += 1;
      const k = Math.min(1, i / steps);
      audio.volume = Math.min(1, Math.max(0, from + (target - from) * k));
      if (k >= 1) this.clearBgmFade();
    }, 24);
  }

  private clearBgmFade(): void {
    if (this.bgmFade) {
      clearInterval(this.bgmFade);
      this.bgmFade = null;
    }
  }

  private ensureRain(): HTMLAudioElement | null {
    if (typeof Audio === "undefined") return null;
    if (!this.rain) {
      this.rain = new Audio(assetUrl(AUDIO_FILES.rain));
      this.rain.loop = true;
      this.rain.preload = "auto";
      this.rain.volume = 0;
    }
    return this.rain;
  }

  private syncRain(): void {
    if (!this.inGame || this.ending) return;
    if (!this.enabled()) return;
    if (RAIN_SCENES.has(this.scene)) this.startRain();
    else this.stopRain();
  }

  private startRain(): void {
    const audio = this.ensureRain();
    if (!audio || !this.enabled()) return;
    this.applyRainVolume();
    if (audio.paused) this.tryPlay(audio, () => this.startRain());
  }

  private stopRain(): void {
    try {
      this.rain?.pause();
    } catch {
      // ignore
    }
  }

  private applyRainVolume(): void {
    if (!this.rain || !this.settings) return;
    this.rain.volume = this.settings.sfx ? Math.min(1, this.settings.sfxVolume * 0.32) : 0;
  }

  /** 播放一句原声。file 是 voices.json 里的相对路径；key 只是查表用。 */
  playVoice(key: string | undefined): void {
    const s = this.settings;
    if (!s?.voice || !key) return;
    const entry = VOICES[key];
    if (!entry) return;
    this.stopVoice();
    if (typeof Audio === "undefined") return;
    const audio = new Audio(assetUrl(entry.file));
    audio.preload = "auto";
    audio.volume = Math.min(1, Math.max(0, s.voiceVolume));
    this.voice = audio;
    this.duckReasons.add("voice");
    this.applyBgmVolume(180);
    const clear = () => {
      if (this.voice !== audio) return;
      this.voice = null;
      this.duckReasons.delete("voice");
      this.applyBgmVolume(280);
    };
    audio.onended = clear;
    audio.onerror = clear;
    this.tryPlay(audio, () => {
      if (this.voice !== audio) return;
      try {
        audio.volume = Math.min(1, Math.max(0, s.voiceVolume));
        void audio.play().catch(() => undefined);
      } catch {
        // ignore
      }
    });
  }

  stopVoice(): void {
    if (this.voiceFade) {
      clearInterval(this.voiceFade);
      this.voiceFade = null;
    }
    if (this.voice) {
      try {
        this.voice.pause();
      } catch {
        // ignore
      }
      this.voice = null;
    }
    this.duckReasons.delete("voice");
    if (this.inGame) this.applyBgmVolume(160);
  }

  stopAllVoicesAndSfx(): void {
    this.stopVoice();
    for (const audio of this.oneShots) {
      try {
        audio.pause();
      } catch {
        // ignore
      }
    }
    this.oneShots.clear();
  }

  playSfx(name: SfxName, gainOverride?: number): void {
    if (!this.settings?.sfx || typeof Audio === "undefined") return;
    try {
      const audio = new Audio(assetUrl(AUDIO_FILES[name]));
      audio.volume = Math.min(
        1,
        Math.max(0, this.settings.sfxVolume * (gainOverride ?? SFX_GAIN[name] ?? 0.6)),
      );
      this.oneShots.add(audio);
      const cleanup = () => this.oneShots.delete(audio);
      audio.onended = cleanup;
      audio.onerror = cleanup;
      const p = audio.play();
      if (p && typeof p.catch === "function") p.catch(cleanup);
    } catch {
      // 音频失败不能阻断游戏。
    }
  }

  playAcquire(): void {
    this.playSfx("acquire");
  }

  /**
   * E5 突脸的合成心跳：低频“咚-咚”双击由缓到急、渐强，约 5 秒，
   * 底下再垫一层 41Hz 轰鸣，让胸腔有震动感。不用现成心跳素材，
   * 是为了拿到比旧 mp3 更重、更快的擂鼓感。
   */
  playScareHeartbeat(): void {
    if (!this.settings?.sfx) return;
    try {
      if (typeof AudioContext === "undefined" && typeof (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext === "undefined") return;
      if (!this.ctx) {
        const Ctor =
          typeof AudioContext !== "undefined"
            ? AudioContext
            : (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        this.ctx = new Ctor();
      }
      const ctx = this.ctx;
      if (ctx.state === "suspended") void ctx.resume();
      const master = ctx.createGain();
      master.gain.value = Math.min(1, this.settings.sfxVolume);
      master.connect(ctx.destination);
      const thump = (at: number, from: number, to: number, vol: number, dur: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(from, at);
        osc.frequency.exponentialRampToValueAtTime(to, at + 0.07);
        gain.gain.setValueAtTime(0.0001, at);
        gain.gain.exponentialRampToValueAtTime(vol, at + 0.016);
        gain.gain.exponentialRampToValueAtTime(0.0001, at + dur);
        osc.connect(gain).connect(master);
        osc.start(at);
        osc.stop(at + dur + 0.05);
      };
      const t0 = ctx.currentTime + 0.05;
      let t = t0;
      let gap = 0.6;
      for (let i = 0; i < 13; i++) {
        const v = Math.min(0.9, 0.62 + i * 0.035);
        thump(t, 180, 50, v, 0.3);
        thump(t, 48, 42, v * 0.4, 0.32);
        thump(t + 0.16, 150, 44, v * 0.62, 0.22);
        t += gap;
        gap = Math.max(0.22, gap * 0.86);
      }
      const lowPass = ctx.createBiquadFilter();
      lowPass.type = "lowpass";
      lowPass.frequency.value = 92;
      const rumbleGain = ctx.createGain();
      rumbleGain.gain.setValueAtTime(0.0001, t0);
      rumbleGain.gain.exponentialRampToValueAtTime(0.24, t0 + 0.5);
      rumbleGain.gain.setValueAtTime(0.24, t - 0.5);
      rumbleGain.gain.exponentialRampToValueAtTime(0.0001, t);
      const rumble = ctx.createOscillator();
      rumble.type = "sawtooth";
      rumble.frequency.value = 41;
      rumble.connect(lowPass).connect(rumbleGain).connect(master);
      rumble.start(t0);
      rumble.stop(t + 0.1);
    } catch {
      // 无 WebAudio 时静默。
    }
  }

  /** 突脸期间把 BGM 压低几秒，让惊吓音和心跳占满耳朵，结束后自动恢复。 */
  duckForScare(ms = 4600): void {
    if (!this.settings?.sfx) return;
    try {
      this.duckReasons.add("scene-scare");
      this.applyBgmVolume(400);
      window.setTimeout(() => {
        this.duckReasons.delete("scene-scare");
        this.syncBgm();
      }, ms);
    } catch {
      // 忽略
    }
  }

  /** 轻量 UI 反馈，纯 WebAudio 合成，不依赖外部素材。 */
  ui(kind: "page" | "tap" | "thread" | "stamp" | "error" | "unlock"): void {
    if (!this.settings?.sfx) return;
    try {
      if (typeof AudioContext === "undefined" && typeof (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext === "undefined") return;
      if (!this.ctx) {
        const Ctor =
          typeof AudioContext !== "undefined"
            ? AudioContext
            : (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        this.ctx = new Ctor();
      }
      const ctx = this.ctx;
      if (ctx.state === "suspended") void ctx.resume();
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const base = this.settings.sfxVolume;
      const map: Record<typeof kind, { f: number; dur: number; vol: number; type?: OscillatorType }> = {
        page: { f: 520, dur: 0.07, vol: 0.025, type: "triangle" },
        tap: { f: 260, dur: 0.035, vol: 0.018, type: "sine" },
        thread: { f: 420, dur: 0.11, vol: 0.03, type: "sine" },
        stamp: { f: 140, dur: 0.16, vol: 0.05, type: "sine" },
        error: { f: 160, dur: 0.12, vol: 0.03, type: "sawtooth" },
        unlock: { f: 680, dur: 0.22, vol: 0.035, type: "triangle" },
      };
      const spec = map[kind];
      osc.type = spec.type ?? "sine";
      osc.frequency.setValueAtTime(spec.f, now);
      if (kind === "unlock") osc.frequency.exponentialRampToValueAtTime(spec.f * 1.5, now + spec.dur);
      if (kind === "error") osc.frequency.exponentialRampToValueAtTime(spec.f * 0.75, now + spec.dur);
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(Math.min(0.12, spec.vol * (0.6 + base)), now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + spec.dur);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + spec.dur + 0.02);
    } catch {
      // 无 WebAudio 时静默。
    }
  }

  /** 场景切换或结局时由界面显式调用来收干净语音。 */
  stopVoiceOnDialogueClose(): void {
    this.stopVoice();
  }

  /** 只读调试快照：供 E2E 和排查“现在有没有音乐、放的是哪一首”。 */
  getBgmSnapshot(): {
    track: BgmTrack | null;
    src: string;
    paused: boolean;
    volume: number;
    currentTime: number;
    readyState: number;
    loop: boolean;
    pendingRetries: number;
  } {
    return {
      track: this.bgmTrack,
      src: this.bgm?.currentSrc || this.bgm?.src || "",
      paused: this.bgm?.paused ?? true,
      volume: this.bgm?.volume ?? 0,
      currentTime: this.bgm?.currentTime ?? 0,
      readyState: this.bgm?.readyState ?? 0,
      loop: this.bgm?.loop ?? false,
      pendingRetries: this.pending.length,
    };
  }
}

export const audio = new AudioDirector();
