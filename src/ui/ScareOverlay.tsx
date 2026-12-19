import { useEffect, useRef, useState } from "react";
import { audio } from "../game/audio";

/** 全屏突脸覆盖层：E5 幻影与档案室抽屉幻觉共用同一套雪花抖动视觉。 */
export function ScareOverlay({ src, fading }: { src: string; fading: boolean }) {
  return (
    <div className={`scare-overlay ${fading ? "is-fading" : ""}`} aria-hidden="true">
      <img className="scare-face" src={src} alt="" draggable={false} />
      <span className="scare-static" aria-hidden="true" />
      <span className="scare-static scare-static-b" aria-hidden="true" />
      <span className="scare-scanlines" aria-hidden="true" />
      <span className="scare-vignette" aria-hidden="true" />
    </div>
  );
}

/**
 * 突脸播放控制：惊吓音 + 合成心跳 + 压低 BGM，闪现 1.25 秒后淡出。
 * active 变 true 时只触发一次；组件卸载后自动复位。
 */
export function useScareFlash(active: boolean): { visible: boolean; fading: boolean } {
  const [visible, setVisible] = useState(false);
  const [fading, setFading] = useState(false);
  const started = useRef(false);
  useEffect(() => {
    if (!active || started.current) return;
    started.current = true;
    audio.playSfx("scare");
    audio.playScareHeartbeat();
    audio.duckForScare();
    setVisible(true);
    setFading(false);
    const fade = window.setTimeout(() => setFading(true), 1250);
    const off = window.setTimeout(() => setVisible(false), 1650);
    return () => {
      window.clearTimeout(fade);
      window.clearTimeout(off);
    };
  }, [active]);
  return { visible, fading };
}
