import type { GameSettings } from "./types";

export const DEFAULT_SETTINGS: GameSettings = {
  music: true,
  sfx: true,
  voice: true,
  musicVolume: 0.42,
  sfxVolume: 0.58,
  voiceVolume: 0.92,
  reducedMotion: false,
  largeText: false,
  hotspotGuide: true,
  onlineAi: false,
  aiBaseUrl: "https://api.openai.com/v1",
  aiModel: "gpt-4o-mini",
};
