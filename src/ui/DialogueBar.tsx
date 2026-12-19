import { useEffect, useRef } from "react";
import { audio } from "../game/audio";
import { useGame } from "../game/store";
import { IconArrowRight, IconSpeaker } from "./Icons";
import { SpeakerSeal } from "./SpeakerSeal";

export function DialogueBar() {
  const dialogue = useGame((s) => s.dialogue);
  const advance = useGame((s) => s.advanceDialogue);
  const skip = useGame((s) => s.skipDialogue);
  const goBtn = useRef<HTMLButtonElement | null>(null);

  const line = dialogue ? dialogue.lines[dialogue.index] : undefined;
  const isLast = dialogue ? dialogue.index >= dialogue.lines.length - 1 : true;

  useEffect(() => {
    if (!dialogue) return;
    const current = dialogue.lines[dialogue.index];
    if (current?.voice) audio.playVoice(current.voice);
    else audio.stopVoice();
    return () => {
      audio.stopVoice();
    };
  }, [dialogue?.lines, dialogue?.index]);

  useEffect(() => {
    if (dialogue) {
      const t = window.setTimeout(() => goBtn.current?.focus({ preventScroll: true }), 30);
      return () => window.clearTimeout(t);
    }
  }, [dialogue?.lines]);

  if (!dialogue || !line) return null;

  return (
    <div
      className="dialogue-layer"
      onClick={(e) => {
        if (e.target === e.currentTarget) advance();
      }}
    >
      <section
        className={`dialogue-paper mood-${line.mood ?? "normal"}`}
        role="dialog"
        aria-modal="false"
        aria-live="polite"
        aria-label={`${line.speaker}：${line.text}`}
        onClick={(e) => {
          if (e.target === e.currentTarget) advance();
        }}
      >
        <div className="dialogue-head">
          <div className="dialogue-speaker">
            <SpeakerSeal speaker={line.speaker} size={42} />
            <div>
              <strong>{line.speaker}</strong>
              {line.voice ? (
                <span className="voice-mark">
                  <IconSpeaker size={13} /> 原声
                </span>
              ) : (
                <span className="voice-mark voice-mark-quiet">手记</span>
              )}
            </div>
          </div>
          <div className="dialogue-progress" aria-label={`第 ${dialogue.index + 1} 句，共 ${dialogue.lines.length} 句`}>
            {dialogue.index + 1} / {dialogue.lines.length}
          </div>
        </div>
        <p className="dialogue-text">{line.text}</p>
        <div className="dialogue-actions">
          <div className="dialogue-actions-left">
            {line.voice ? (
              <button
                className="text-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  audio.playVoice(line.voice);
                }}
                aria-label="重听这一句原声"
              >
                <IconSpeaker size={15} /> 再听一遍
              </button>
            ) : null}
            {dialogue.lines.length > 1 ? (
              <button
                className="text-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  audio.ui("page");
                  skip();
                }}
              >
                跳过这段
              </button>
            ) : null}
          </div>
          <button
            ref={goBtn}
            className="btn btn-ink dialogue-next"
            onClick={(e) => {
              e.stopPropagation();
              audio.ui("page");
              advance();
            }}
          >
            {isLast ? "收起" : "继续"}
            <IconArrowRight size={17} />
          </button>
        </div>
      </section>
    </div>
  );
}
