import { useEffect, useMemo, useRef, useState } from "react";
import { EndingArt } from "../art/EndingArt";
import { SCARE_IMAGE_E5, assetUrl } from "../game/assets";
import { ENDING_DEFS, getEndingLines } from "../data/endings";
import { audio } from "../game/audio";
import { useGame } from "../game/store";
import { IconArrowRight, IconBack, IconSpeaker } from "./Icons";
import { ScareOverlay, useScareFlash } from "./ScareOverlay";
import { SpeakerSeal } from "./SpeakerSeal";

export function EndingScreen() {
  const ending = useGame((s) => s.ending);
  const state = useGame((s) => s);
  const restore = useGame((s) => s.restoreCheckpoint);
  const toTitle = useGame((s) => s.returnToTitle);
  const openOverlay = useGame((s) => s.openOverlay);
  const [revealed, setRevealed] = useState(1);
  const nextBtn = useRef<HTMLButtonElement | null>(null);
  const id = ending?.id;
  const wasSeen = ending?.wasSeenBefore ?? false;
  const lines = useMemo(() => (id ? getEndingLines(state, id, wasSeen) : []), [id, wasSeen]);

  useEffect(() => {
    setRevealed(1);
  }, [id]);

  useEffect(() => {
    if (id !== "E5") return;
    const img = new Image();
    img.src = assetUrl(SCARE_IMAGE_E5);
  }, [id]);

  useEffect(() => {
    if (!id) return;
    const current = lines[revealed - 1];
    if (current?.voice) audio.playVoice(current.voice);
    else audio.stopVoice();
    return () => audio.stopVoice();
  }, [id, revealed, lines]);

  const { visible: scare, fading: scareFading } = useScareFlash(id === "E5" && revealed >= 2);

  useEffect(() => {
    if (!ending) return;
    const t = window.setTimeout(() => nextBtn.current?.focus({ preventScroll: true }), 80);
    return () => window.clearTimeout(t);
  }, [ending, revealed]);

  if (!ending || !id) return null;
  const def = ENDING_DEFS[id];
  const finished = revealed >= lines.length;

  function next() {
    if (finished) return;
    audio.ui("page");
    setRevealed((n) => Math.min(lines.length, n + 1));
  }

  return (
    <div
      className={`ending-screen ending-${def.art} ${scare ? "is-scare" : ""}`}
      data-ending={id}
      data-seen-before={wasSeen ? "true" : "false"}
    >
      <div className="ending-bg" aria-hidden="true">
        <EndingArt id={id} />
      </div>
      <div className="ending-shade" aria-hidden="true" />
      {scare ? <ScareOverlay src={assetUrl(SCARE_IMAGE_E5)} fading={scareFading} /> : null}
      <div className="ending-top">
        <span className="ending-kicker">结局 · {id}</span>
        <span className="ending-kicker ending-kicker-right">
          {wasSeen ? "这一页读过，但今晚又有了回声" : "已记入结局图鉴"}
        </span>
      </div>
      <main className="ending-main">
        <div className="ending-title-wrap">
          <span className="ending-pre">手记最后一页</span>
          <h1 className="ending-title brush">{def.name}</h1>
          <p className="ending-tagline">{def.tagline}</p>
        </div>
        <section className="ending-sheet" aria-label="结局正文">
          <div className="ending-lines" aria-live="polite">
            {lines.slice(0, revealed).map((line, idx) => {
              const isCurrent = idx === revealed - 1;
              const isNarration = line.speaker === "旁白";
              return (
                <div
                  key={`${idx}-${line.text.slice(0, 8)}`}
                  className={`ending-line ${isCurrent ? "is-current" : "is-old"} ${isNarration ? "is-narration" : "is-speech"} mood-${line.mood ?? "normal"}`}
                >
                  {!isNarration ? (
                    <div className="ending-line-head">
                      <SpeakerSeal speaker={line.speaker} size={32} />
                      <strong>{line.speaker}</strong>
                      {line.voice ? (
                        <span className="voice-mark">
                          <IconSpeaker size={13} /> 原声
                        </span>
                      ) : null}
                    </div>
                  ) : null}
                  <p>{line.text}</p>
                </div>
              );
            })}
            {!finished ? <span className="ending-typing" aria-hidden="true">…</span> : null}
          </div>
          <div className="ending-controls">
            {!finished ? (
              <>
                <span className="ending-count">{revealed} / {lines.length}</span>
                <button ref={nextBtn} className="btn btn-paper ending-next" onClick={next}>
                  读下一句 <IconArrowRight size={17} />
                </button>
              </>
            ) : (
              <>
                <span className="ending-stamp" aria-hidden="true">已落笔</span>
                <button
                  ref={nextBtn}
                  className="btn btn-primary ending-rewind"
                  onClick={() => {
                    audio.ui("page");
                    restore();
                  }}
                >
                  <IconBack size={16} /> 回到 02:00 之前
                </button>
                <button className="btn btn-ghost" onClick={() => openOverlay("endingGallery")}>
                  结局图鉴
                </button>
                <button className="btn btn-ghost" onClick={toTitle}>
                  返回标题
                </button>
              </>
            )}
          </div>
        </section>
      </main>
      <footer className="ending-foot">
        <span>《雾屿回声》· {def.name}</span>
        <span>{finished ? "回到 02:00 之前，仍可换一种落笔的方式。" : "这一页读完，再决定下一步。"}</span>
      </footer>
    </div>
  );
}
