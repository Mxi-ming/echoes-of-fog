import { ENDING_DEFS, ENDING_GALLERY_ORDER } from "../data/endings";
import { useGame } from "../game/store";
import { OverlayFrame } from "./OverlayFrame";

const PREVIEW: Record<string, string> = {
  E1: "雨湿的报纸头版",
  E2: "晨光里的借阅台",
  E3: "冷雨洗过的台阶",
  E4: "天台栏杆与旧纸",
  E5: "向下的、没有灯的一层",
};

export function EndingGallery() {
  const close = useGame((s) => s.closeOverlay);
  const seen = useGame((s) => s.meta.seenEndings);
  return (
    <OverlayFrame
      title="结局图鉴"
      kicker={`已抵达 ${ENDING_GALLERY_ORDER.filter((id) => seen.includes(id)).length} / 5`}
      subtitle="同一份调查，可以落成不同的答案。看过的那一页会留在这里，不会再从手记里消失。"
      onClose={close}
      size="large"
    >
      <div className="gallery-grid">
        {ENDING_GALLERY_ORDER.map((id, i) => {
          const def = ENDING_DEFS[id];
          const isSeen = seen.includes(id);
          return (
            <article className={`gallery-card gallery-${def.art} ${isSeen ? "is-seen" : "is-unseen"}`} key={id}>
              <span className="gallery-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="gallery-tag">{isSeen ? "已抵达" : "尚未抵达"}</span>
              <h3>{isSeen ? `《${def.name}》` : "？？？"}</h3>
              <p>{isSeen ? def.tagline : "还有一页在旧馆的某个地方。也许不是这一更，也许不在这一页里。"}</p>
              <small>{isSeen ? PREVIEW[def.art] : "去场景里走走，再把两张纸放在一起看。"}</small>
            </article>
          );
        })}
      </div>
      <p className="gallery-foot">
        “回到 02:00 之前”会回到落笔前的那一瞬间：所有证物、推论、对话和走过的地方都在，不必重走三更。
      </p>
    </OverlayFrame>
  );
}
