import { useEffect } from "react";
import { EvidenceArt } from "../art/EvidenceArt";
import { ItemIcon } from "../art/ItemIcon";
import { EVIDENCE_IDS, type EvidenceId } from "../data/evidence";
import { ITEM_IDS, type ItemId } from "../data/items";
import { audio } from "../game/audio";
import { useGame } from "../game/store";
import { IconClose, IconSpark } from "./Icons";

function NoticeArt({ icon, kind }: { icon?: string; kind: string }) {
  if (kind === "insight") {
    return (
      <span className="notice-seal" aria-hidden="true">
        <IconSpark size={28} />
      </span>
    );
  }
  if (icon && (EVIDENCE_IDS as readonly string[]).includes(icon) && kind === "evidence") {
    return (
      <span className="notice-art">
        <EvidenceArt id={icon as EvidenceId} />
      </span>
    );
  }
  if (icon && (ITEM_IDS as readonly string[]).includes(icon)) {
    return (
      <span className="notice-art">
        <ItemIcon id={icon as ItemId} />
      </span>
    );
  }
  return (
    <span className="notice-seal" aria-hidden="true">
      <IconSpark size={26} />
    </span>
  );
}

export function NoticeToast() {
  const notice = useGame((s) => s.notice);
  const dismiss = useGame((s) => s.dismissNotice);

  useEffect(() => {
    if (!notice) return;
    if (["evidence", "item", "insight", "success"].includes(notice.kind)) audio.playAcquire();
    const timer = window.setTimeout(() => {
      if (useGame.getState().notice?.id === notice.id) dismiss();
    }, 5200);
    return () => window.clearTimeout(timer);
  }, [notice, dismiss]);

  if (!notice) return null;
  return (
    <aside
      className={`notice-toast notice-${notice.kind}`}
      key={notice.id}
      role="status"
      aria-live="polite"
      onClick={dismiss}
    >
      <div className="notice-art-wrap">
        <NoticeArt icon={notice.icon} kind={notice.kind} />
      </div>
      <div className="notice-copy">
        <strong>{notice.title}</strong>
        {notice.body ? <p>{notice.body}</p> : null}
        {notice.kind === "evidence" ? <span className="notice-foot">证据板已更新 · 点右上角 × 收起</span> : null}
      </div>
      <button
        className="notice-close"
        onClick={(e) => {
          e.stopPropagation();
          dismiss();
        }}
        aria-label="收起提示"
      >
        <IconClose size={16} />
      </button>
    </aside>
  );
}
