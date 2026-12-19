import { useEffect, useRef, useState, type FormEvent } from "react";
import { readApiKey } from "../game/onlineAi";
import { useGame } from "../game/store";
import { IconArrowRight, IconRadio } from "./Icons";
import { OverlayFrame } from "./OverlayFrame";

const QUICK = [
  "现在该做什么？",
  "你是谁？",
  "那晚到底怎样？",
  "有人替你顶班。",
];

export function RadioPanel() {
  const close = useGame((s) => s.closeOverlay);
  const online = useGame((s) => s.flags.radio_online);
  const history = useGame((s) => s.radioHistory);
  const busy = useGame((s) => s.radioBusy);
  const sendRadio = useGame((s) => s.sendRadio);
  const openConfirm = useGame((s) => s.openConfirm);
  const onlineEnabled = useGame((s) => s.settings.onlineAi);
  const aiModel = useGame((s) => s.settings.aiModel);
  const openOverlay = useGame((s) => s.openOverlay);
  const [text, setText] = useState("");
  const listRef = useRef<HTMLDivElement | null>(null);
  const hasKey = Boolean(readApiKey().trim());
  const modeLabel = onlineEnabled && hasKey ? `在线增强 · ${aiModel || "未填模型"}` : "本地共读 · 离线";

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [history.length, busy]);

  async function submitText(raw: string) {
    if (busy || !raw.trim()) return;
    setText("");
    await sendRadio(raw);
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    void submitText(text);
  }

  return (
    <OverlayFrame
      title="回响电台"
      kicker="值班室 · 旧馆内线"
      subtitle="不是全知助手，是留在值班室频道里的那个声音。它只说自己知道的，也只认你带回来的那几张纸。"
      onClose={close}
      size="large"
      variant="dark"
      className="radio-frame"
    >
      {!online ? (
        <div className="radio-offline">
          <div className="radio-offline-icon" aria-hidden="true"><IconRadio size={50} /></div>
          <h3>频道里只有雨声</h3>
          <p>
            对讲机还没有接通。一层大厅的失物招领盒里，躺着一只没有电池的旧对讲机；
            电池在档案室 1999 年抽屉里。把两样东西放在一起，频道就会亮起来。
          </p>
          <p className="radio-offline-note">没接通也不影响主线；所有结局都能在没有电台的情况下抵达。</p>
          <div className="overlay-action-row">
            <button className="btn btn-ghost" onClick={close}>收起电台</button>
          </div>
        </div>
      ) : (
        <div className="radio-console">
          <div className="radio-set" aria-hidden="true">
            <div className="radio-speaker">
              {Array.from({ length: 7 }).map((_, i) => (
                <span key={i} style={{ width: `${[...Array(5)].map((_, j) => (j * 17 + i * 13) % 7 + 3).join("")}px` }} />
              ))}
            </div>
            <div className="radio-brand">ECHO · 值班室</div>
            <div className="radio-dial">
              <span>FM</span>
              <b>103.0</b>
              <span>雨</span>
            </div>
            <div className="radio-leds" aria-hidden="true">
              <i className="is-on" /><i className="is-on" /><i /><i />
            </div>
          </div>
          <div className="radio-main">
            <div className="radio-status">
              <span><i className="radio-status-dot" aria-hidden="true" /> 频道已接通</span>
              <span className={`radio-mode ${onlineEnabled && hasKey ? "is-online" : ""}`}>{modeLabel}</span>
            </div>
            <div className="radio-messages" ref={listRef} aria-live="polite" aria-label="与守夜人的对话记录">
              {history.length === 0 ? (
                <div className="radio-msg radio-msg-keeper radio-greeting">
                  <span className="radio-msg-who">值班室</span>
                  <p>……频道里有雨声。……值班室。要问什么，就问吧。不知道的，我会说不知道。</p>
                </div>
              ) : null}
              {history.map((m) => (
                <div className={`radio-msg radio-msg-${m.role}`} key={m.id}>
                  <span className="radio-msg-who">{m.role === "player" ? "你" : "值班室"}</span>
                  <p>{m.text}</p>
                  {m.role === "keeper" && m.mode && m.mode !== "local" ? (
                    <span className={`radio-msg-mode mode-${m.mode}`}>
                      {m.mode === "online" ? `在线增强 · ${aiModel}` : "在线未接通 · 已用本地共读回答"}
                    </span>
                  ) : null}
                </div>
              ))}
              {busy ? (
                <div className="radio-msg radio-msg-keeper radio-waiting" aria-label="正在等待回应">
                  <span className="radio-msg-who">值班室</span>
                  <p><span className="radio-dots" aria-hidden="true">···</span> 频道里只有雨声……</p>
                </div>
              ) : null}
            </div>
            <div className="radio-quick" aria-label="快捷问法">
              {QUICK.map((q) => (
                <button key={q} className="radio-quick-btn" disabled={busy} onClick={() => void submitText(q)}>
                  {q}
                </button>
              ))}
            </div>
            <form className="radio-input-row" onSubmit={onSubmit}>
              <label htmlFor="radio-input" className="sr-only">对守夜人说什么</label>
              <input
                id="radio-input"
                type="text"
                value={text}
                maxLength={200}
                disabled={busy}
                onChange={(e) => setText(e.target.value)}
                placeholder="问守夜人：下一步… / 林晚… / 那晚…"
                autoComplete="off"
              />
              <button className="btn btn-primary" type="submit" disabled={busy || !text.trim()}>
                发送 <IconArrowRight size={16} />
              </button>
            </form>
            <div className="radio-foot">
              <span>它只会依据你已解锁的证物和推论回答。没查到的，它会直说不知道。</span>
              <button
                className="text-btn"
                onClick={() => {
                  openOverlay("settings");
                }}
              >
                在线增强 / 电台设置
              </button>
              {history.length > 0 ? (
                <button
                  className="text-btn"
                  onClick={() => {
                    openConfirm({
                      title: "清空与守夜人的对话记录？",
                      body: "只清空电台里的聊天，证物、推论与手记进度不会受到影响。",
                      confirmLabel: "清空对话",
                      cancelLabel: "留着",
                      onConfirm: () => useGame.getState().clearRadioHistory(),
                    });
                  }}
                >
                  清空对话
                </button>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </OverlayFrame>
  );
}
