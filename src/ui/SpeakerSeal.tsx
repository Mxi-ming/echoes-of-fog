import type { SpeakerId } from "../game/types";

const META: Record<string, { id: string; tone: string }> = {
  旁白: { id: "narration", tone: "ink" },
  手记: { id: "note", tone: "ink" },
  你: { id: "you", tone: "ink" },
  张明: { id: "zhang", tone: "teal" },
  陈老师: { id: "chen", tone: "ochre" },
  老周: { id: "laozhou", tone: "rust" },
  林晚: { id: "linwan", tone: "rose" },
  值班室: { id: "radio", tone: "radio" },
};

export function SpeakerSeal({
  speaker,
  size = 46,
}: {
  speaker: SpeakerId | string;
  size?: number;
}) {
  const meta = META[speaker] ?? { id: "note", tone: "ink" };
  return (
    <span
      className={`speaker-seal seal-${meta.tone}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 100 100" focusable="false">
        <use href={`#av-${meta.id}`} />
      </svg>
    </span>
  );
}
