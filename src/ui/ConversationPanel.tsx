import { useEffect, useRef } from "react";
import { CONVERSATION_META, getTopics } from "../data/conversations";
import { audio } from "../game/audio";
import { useGame } from "../game/store";
import { IconArrowRight } from "./Icons";
import { SpeakerSeal } from "./SpeakerSeal";

const SEAL_BY_CONVERSATION = {
  chen_counter: "陈老师",
  chen_archive: "陈老师",
  zhang_corridor: "张明",
  zhou_roof: "老周",
} as const;

export function ConversationPanel() {
  const conversation = useGame((s) => s.conversation);
  const state = useGame((s) => s);
  const close = useGame((s) => s.closeConversation);
  const choose = useGame((s) => s.chooseTopic);
  const firstTopicRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (conversation) {
      const t = window.setTimeout(() => firstTopicRef.current?.focus({ preventScroll: true }), 40);
      return () => window.clearTimeout(t);
    }
  }, [conversation]);

  if (!conversation) return null;
  const meta = CONVERSATION_META[conversation];
  const topics = getTopics(conversation, state);
  const seal = SEAL_BY_CONVERSATION[conversation];

  return (
    <div
      className="conversation-layer"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <section className="conversation-panel" role="dialog" aria-modal="true" aria-label={`${meta.title} · 选择话题`}>
        <header className="conversation-head">
          <SpeakerSeal speaker={seal} size={48} />
          <div>
            <span className="conversation-kicker">话题 · 选择一句来问</span>
            <h2>{meta.title}</h2>
          </div>
        </header>
        <p className="conversation-prompt">{meta.prompt}</p>
        <div className="conversation-topics">
          {topics.length === 0 ? (
            <p className="conversation-empty">{meta.emptyHint ?? "他沉默着，像在等你先拿出点什么。"}</p>
          ) : (
            topics.map((topic, i) => (
              <button
                key={topic.id}
                ref={i === 0 ? firstTopicRef : undefined}
                className="topic-btn"
                onClick={() => {
                  audio.ui("page");
                  choose(topic.id);
                }}
              >
                <span className="topic-index">{String(i + 1).padStart(2, "0")}</span>
                <span className="topic-text">{topic.label}</span>
                <IconArrowRight size={18} />
              </button>
            ))
          )}
        </div>
        <div className="conversation-foot">
          <span>问过的话题会留在这里；先不打扰，也不算失礼。</span>
          <button className="btn btn-ghost" onClick={close}>
            先不打扰
          </button>
        </div>
      </section>
    </div>
  );
}
