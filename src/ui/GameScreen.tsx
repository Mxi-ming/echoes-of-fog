import { BottomDock } from "./BottomDock";
import { ConversationPanel } from "./ConversationPanel";
import { DialogueBar } from "./DialogueBar";
import { MobileContext } from "./MobileContext";
import { MobileNav } from "./MobileNav";
import { PhaseBanner } from "./PhaseBanner";
import { StageViewport } from "./StageViewport";
import { TopBar } from "./TopBar";

export function GameScreen() {
  return (
    <div className="game-screen">
      <TopBar />
      <main className="stage-area">
        <StageViewport />
        <MobileContext />
        <DialogueBar />
        <ConversationPanel />
      </main>
      <BottomDock />
      <MobileNav />
      <PhaseBanner />
    </div>
  );
}
