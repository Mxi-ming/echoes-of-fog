export type Phase = 1 | 2 | 3;

export const SCENE_IDS = [
  "gate",
  "lobby",
  "counter",
  "corridor",
  "archive",
  "basement",
  "floor3",
  "duty",
  "roof",
] as const;
export type SceneId = (typeof SCENE_IDS)[number];

export const ENDING_IDS = ["E1", "E2", "E3", "E4", "E5"] as const;
export type EndingId = (typeof ENDING_IDS)[number];

export const RELATIONS = ["矛盾", "同源", "指向", "印证"] as const;
export type Relation = (typeof RELATIONS)[number];

export type SpeakerId = "旁白" | "你" | "张明" | "陈老师" | "老周" | "林晚" | "值班室" | "手记";

export interface DialogueLine {
  speaker: SpeakerId;
  text: string;
  voice?: string;
  /** 仅影响对白条的语气/装饰，不改变逻辑。 */
  mood?: "normal" | "soft" | "tense" | "stern" | "sad" | "memory" | "letter" | "radio" | "surprised" | "calm";
}

export type OverlayId =
  | "intro"
  | "help"
  | "evidence"
  | "journal"
  | "map"
  | "settings"
  | "voices"
  | "credits"
  | "endingGallery"
  | "archiveLock"
  | "clock"
  | "final"
  | "radio";

export interface Edge {
  a: string;
  b: string;
  relation: Relation;
  insight: string;
}

export interface RadioMessage {
  id: string;
  role: "player" | "keeper";
  text: string;
  mode?: "local" | "online" | "fallback" | "system";
}

export interface EndingView {
  id: EndingId;
  wasSeenBefore: boolean;
}

export interface GameSettings {
  music: boolean;
  sfx: boolean;
  voice: boolean;
  musicVolume: number;
  sfxVolume: number;
  voiceVolume: number;
  reducedMotion: boolean;
  largeText: boolean;
  hotspotGuide: boolean;
  onlineAi: boolean;
  aiBaseUrl: string;
  aiModel: string;
}

export type Checkpoint = Pick<
  CoreState,
  "scene" | "phase" | "items" | "evidence" | "insights" | "edges" | "flags" | "radioHistory"
>;

export interface CoreState {
  started: boolean;
  scene: SceneId;
  phase: Phase;
  items: string[];
  evidence: string[];
  insights: string[];
  edges: Edge[];
  flags: Record<string, boolean>;
  meta: {
    seenEndings: EndingId[];
  };
  settings: GameSettings;
  radioHistory: RadioMessage[];
  ending: EndingView | null;
  checkpoint: Checkpoint | null;
}

export interface DialogueState {
  lines: DialogueLine[];
  index: number;
  /** 非持久化，对话读完后的动作（例如打开话题面板）。 */
  after?: (() => void) | null;
}

export interface Notice {
  id: number;
  kind: "item" | "evidence" | "insight" | "info" | "error" | "success";
  title: string;
  body?: string;
  icon?: string;
  detail?: string;
}

export interface ConfirmRequest {
  title: string;
  body: string;
  confirmLabel: string;
  cancelLabel: string;
  onConfirm: () => void;
  danger?: boolean;
}

export type ConversationId = "chen_counter" | "chen_archive" | "zhang_corridor" | "zhou_roof";

export interface OnlineAiConfig {
  enabled: boolean;
  baseUrl: string;
  model: string;
  apiKey: string;
}
