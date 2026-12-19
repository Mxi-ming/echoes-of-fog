import { useEffect, useRef, useState } from "react";
import { SCARE_IMAGE_CHEN, assetUrl } from "../game/assets";
import { audio } from "../game/audio";
import { useGame } from "../game/store";
import { IconArrowDown, IconArrowUp } from "./Icons";
import { ScareOverlay, useScareFlash } from "./ScareOverlay";
import { OverlayFrame } from "./OverlayFrame";

function wheelStep(curr: number, delta: number): number {
  return (curr + delta + 10) % 10;
}

export function ArchiveLockOverlay() {
  const [digits, setDigits] = useState<[number, number, number]>([0, 0, 0]);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [scareArmed, setScareArmed] = useState(false);
  const firedRef = useRef(false);
  const delayedTryRef = useRef<number | null>(null);
  const close = useGame((s) => s.closeOverlay);
  const catalogRead = useGame((s) => Boolean(s.flags.catalog_read));
  const tryCode = useGame((s) => s.tryArchiveCode);
  const { visible: scareVisible, fading: scareFading } = useScareFlash(scareArmed);

  // 拨轮盘的时间正好用来预载突脸图，闪现时不白屏。
  useEffect(() => {
    const img = new Image();
    img.src = assetUrl(SCARE_IMAGE_CHEN);
  }, []);

  useEffect(() => () => {
    if (delayedTryRef.current !== null) window.clearTimeout(delayedTryRef.current);
  }, []);

  function spin(index: number, delta: number) {
    setError(false);
    setDigits((d) => {
      const next: [number, number, number] = [...d] as [number, number, number];
      next[index] = wheelStep(next[index], delta);
      return next;
    });
    audio.ui("tap");
  }

  function submit() {
    const code = digits.join("");
    // 密码正确时先让幻觉突脸演完，再真正开抽屉、出对话。
    if (code.trim() === "117" && !firedRef.current) {
      firedRef.current = true;
      audio.ui("unlock");
      setScareArmed(true);
      delayedTryRef.current = window.setTimeout(() => tryCode(code), 1700);
      return;
    }
    const ok = tryCode(code);
    if (ok) {
      audio.ui("unlock");
    } else {
      setError(true);
      setAttempt((n) => n + 1);
      audio.ui("error");
    }
  }

  return (
    <>
      <OverlayFrame
        title="1999 年的抽屉"
        kicker="档案室 · 卷号锁"
        subtitle="三枚黄铜数字轮。年份与日子都在上面，只看你记不记得该把它们怎么排。"
        onClose={close}
        size="medium"
        variant="paper"
      >
        <div className={`lock-stage ${error ? "lock-shake" : ""}`} key={attempt}>
          <div className="lock-drawer" aria-hidden="true">
            <span className="lock-drawer-label">1999</span>
            <span className="lock-drawer-line" />
            <span className="lock-drawer-handle" />
          </div>
          <div className="lock-wheels" role="group" aria-label="三位卷号锁">
            {digits.map((digit, i) => (
              <div className="lock-wheel" key={i}>
                <button className="wheel-btn" onClick={() => spin(i, 1)} aria-label={`第 ${i + 1} 位加一`}>
                  <IconArrowUp size={23} />
                </button>
                <span className="wheel-digit" aria-live="polite">{digit}</span>
                <button className="wheel-btn" onClick={() => spin(i, -1)} aria-label={`第 ${i + 1} 位减一`}>
                  <IconArrowDown size={23} />
                </button>
              </div>
            ))}
          </div>
          <p className="lock-clue">
            {catalogRead
              ? "手记里夹着那张目录卡：1999 年 11 月 7 日，卷号 117。三位锁要的，正是这三个数字。"
              : "三位卷号。大厅的目录柜里，应该还留着 1999 年的索引卡。"}
          </p>
          {error ? <p className="lock-error" role="alert">锁舌没有动。再想想那个日子。</p> : null}
          <div className="overlay-action-row">
            <button className="btn btn-ghost" onClick={close}>再想想</button>
            <button className="btn btn-primary" onClick={submit}>
              把锁拨开
            </button>
          </div>
        </div>
      </OverlayFrame>
      {scareVisible ? <ScareOverlay src={assetUrl(SCARE_IMAGE_CHEN)} fading={scareFading} /> : null}
    </>
  );
}
