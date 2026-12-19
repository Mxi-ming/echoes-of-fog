export function assetUrl(path: string): string {
  const rawBase = import.meta.env.BASE_URL || "/";
  const base = rawBase.endsWith("/") ? rawBase : `${rawBase}/`;
  return `${base}${path.replace(/^\/+/, "")}`;
}

export const AUDIO_FILES = {
  bgm: "audio/bgm_twisted_dream.mp3",
  bgmHi: "audio/bgm_hi_temporex.mp3",
  rain: "audio/sfx/rain_loop.mp3",
  bell: "audio/sfx/bell_two.mp3",
  heartbeat: "audio/sfx/heartbeat.mp3",
  acquire: "audio/sfx/acquire.mp3",
  scare: "audio/sfx/scare_stinger.mp3",
} as const;

/** E5 幻影与档案室幻觉的突脸外部位图；进相关界面即预载，保证闪现时不白屏。 */
export const SCARE_IMAGE_E5 = "img/scare_e5_phantom.jpg";
export const SCARE_IMAGE_CHEN = "img/scare_chen_phantom.jpg";

export const SCENE_LABELS: Record<string, string> = {
  gate: "雨门",
  lobby: "一层大厅",
  counter: "借阅台",
  corridor: "二楼走廊",
  archive: "档案室",
  basement: "地下室",
  floor3: "三层回廊",
  duty: "值班室",
  roof: "天台",
};

export const PHASE_LABELS: Record<1 | 2 | 3, string> = {
  1: "初更 · 雨落",
  2: "二更 · 灯影",
  3: "三更 · 钟鸣",
};

export const PHASE_TIMES: Record<1 | 2 | 3, string> = {
  1: "21:30",
  2: "00:00",
  3: "02:00",
};
