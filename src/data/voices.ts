import rawVoices from "./voices.json";

export interface VoiceEntry {
  key: string;
  file: string;
  speaker: "张明" | "陈老师" | "老周" | "林晚";
  text: string;
  source: string;
  node: string;
  legacyOnly: boolean;
}

export const VOICES = rawVoices as Record<string, VoiceEntry>;
export const VOICE_LIST: VoiceEntry[] = Object.values(VOICES);

export const VOICES_BY_SPEAKER: Record<VoiceEntry["speaker"], VoiceEntry[]> = {
  老周: VOICE_LIST.filter((v) => v.speaker === "老周"),
  陈老师: VOICE_LIST.filter((v) => v.speaker === "陈老师"),
  张明: VOICE_LIST.filter((v) => v.speaker === "张明"),
  林晚: VOICE_LIST.filter((v) => v.speaker === "林晚"),
};

export function isVoiceKey(key: string | undefined): key is string {
  return Boolean(key && VOICES[key]);
}
