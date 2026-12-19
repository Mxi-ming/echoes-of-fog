import { useEffect, type CSSProperties } from "react";
import { ArtDefs } from "./art/ArtDefs";
import { AvatarArtDefs } from "./art/AvatarArt";
import { assetUrl } from "./game/assets";
import { audio } from "./game/audio";
import { useGame } from "./game/store";
import { ConfirmDialog } from "./ui/ConfirmDialog";
import { EndingScreen } from "./ui/EndingScreen";
import { GameScreen } from "./ui/GameScreen";
import { NoticeToast } from "./ui/NoticeToast";
import { OverlayLayer } from "./ui/OverlayLayer";
import { TitleScreen } from "./ui/TitleScreen";

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable;
}

function isInteractiveTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return Boolean(target.closest("button, a, input, textarea, select, [role='button'], [contenteditable='true']"));
}

export function App() {
  const screen = useGame((s) => s.screen);
  const settings = useGame((s) => s.settings);
  const scene = useGame((s) => s.scene);
  const endingId = useGame((s) => s.ending?.id ?? null);
  const overlay = useGame((s) => s.overlay);

  // 声音通道：设置/场景/结局是唯一真相源。
  useEffect(() => {
    audio.setSettings(settings);
    if (screen === "game") {
      audio.setIntro(overlay === "intro");
      audio.setScene(scene);
      audio.setEnding(endingId);
      audio.setScreen(true);
    } else {
      audio.setScreen(false);
      audio.setIntro(false);
      audio.setEnding(null);
    }
  }, [settings, screen, scene, endingId, overlay]);

  // 首次用户手势解锁音频；之后不需要重复请求权限。
  useEffect(() => {
    const unlock = () => audio.unlock();
    window.addEventListener("pointerdown", unlock, { capture: true, passive: true });
    window.addEventListener("keydown", unlock, { capture: true });
    return () => {
      window.removeEventListener("pointerdown", unlock, { capture: true });
      window.removeEventListener("keydown", unlock, { capture: true });
    };
  }, []);

  // 全局键盘：Escape 关闭最上层的纸页；没有弹层时提供少量快捷键。
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const s = useGame.getState();
      if (e.key === "Escape") {
        if (s.confirm) {
          s.resolveConfirm(false);
          e.preventDefault();
          return;
        }
        if (s.phaseBanner) {
          s.dismissPhaseBanner();
          return;
        }
        if (s.dialogue) {
          s.skipDialogue();
          e.preventDefault();
          return;
        }
        if (s.conversation) {
          s.closeConversation();
          e.preventDefault();
          return;
        }
        if (s.overlay) {
          if (s.overlay === "intro") s.finishIntro();
          else s.closeOverlay();
          e.preventDefault();
          return;
        }
        return;
      }

      if (isTypingTarget(e.target)) return;
      if (!s.started || s.screen !== "game" || s.ending) return;

      if (e.key === " " || e.key === "Enter") {
        if (s.dialogue && !s.overlay && !isInteractiveTarget(e.target)) {
          e.preventDefault();
          s.advanceDialogue();
        }
        return;
      }

      if (s.dialogue || s.conversation || s.confirm || s.phaseBanner || s.overlay) return;
      const key = e.key.toLowerCase();
      if (key === "e") s.openOverlay("evidence");
      else if (key === "j") s.openOverlay("journal");
      else if (key === "m") s.openOverlay("map");
      else if (key === "r") s.openOverlay("radio");
      else if (key === "h") s.setSettings({ hotspotGuide: !s.settings.hotspotGuide });
      else if (key === "?") s.openOverlay("help");
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // 自定义属性里的 url() 在构建后会相对 CSS 文件（assets/）解析，因此这里解析成页面绝对地址
  const absUrl = (path: string) => new URL(assetUrl(path), document.baseURI).href;
  const style = {
    "--grain-url": `url("${absUrl("textures/grain.png")}")`,
    "--wash-url": `url("${absUrl("textures/wash-stains.png")}")`,
  } as CSSProperties;

  return (
    <div
      className={`app-root ${settings.largeText ? "large-text" : ""} ${settings.reducedMotion ? "reduced-motion" : ""}`}
      style={style}
    >
      <ArtDefs />
      <AvatarArtDefs />
      {screen === "title" ? <TitleScreen /> : null}
      {screen === "game" && endingId ? <EndingScreen /> : null}
      {screen === "game" && !endingId ? <GameScreen /> : null}
      <OverlayLayer />
      <NoticeToast />
      <ConfirmDialog />
    </div>
  );
}
