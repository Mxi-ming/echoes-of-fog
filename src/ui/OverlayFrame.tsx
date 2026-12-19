import { useEffect, useRef, type ReactNode } from "react";
import { IconClose } from "./Icons";

export type OverlayVariant = "paper" | "dark" | "blue";
export type OverlaySize = "medium" | "large" | "xlarge" | "board" | "full";

export function OverlayFrame({
  title,
  kicker,
  subtitle,
  children,
  onClose,
  variant = "paper",
  size = "large",
  className = "",
  footer,
}: {
  title: string;
  kicker?: string;
  subtitle?: string;
  children: ReactNode;
  onClose: () => void;
  variant?: OverlayVariant;
  size?: OverlaySize;
  className?: string;
  footer?: ReactNode;
}) {
  const panelRef = useRef<HTMLElement | null>(null);
  useEffect(() => {
    // 打开时把焦点放在面板本身，方便键盘用户直接 Esc / Tab。
    const t = window.setTimeout(() => panelRef.current?.focus(), 30);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <div
      className="overlay-backdrop"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <section
        ref={panelRef}
        className={`overlay-panel overlay-${variant} overlay-size-${size} ${className}`}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <header className="overlay-head">
          <div className="overlay-heading">
            {kicker ? <div className="overlay-kicker">{kicker}</div> : null}
            <h2 className="overlay-title">{title}</h2>
            {subtitle ? <p className="overlay-subtitle">{subtitle}</p> : null}
          </div>
          <button className="icon-btn overlay-close" onClick={onClose} aria-label="关闭，回到场景" title="关闭（Esc）">
            <IconClose size={22} />
          </button>
        </header>
        <div className="overlay-body">{children}</div>
        {footer ? <footer className="overlay-foot">{footer}</footer> : null}
      </section>
    </div>
  );
}
