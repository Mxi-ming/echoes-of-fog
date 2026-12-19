import { useGame } from "../game/store";
import { ArchiveLockOverlay } from "./ArchiveLockOverlay";
import { ClockOverlay } from "./ClockOverlay";
import { CreditsPanel } from "./CreditsPanel";
import { EndingGallery } from "./EndingGallery";
import { EvidenceBoard } from "./EvidenceBoard";
import { FinalPage } from "./FinalPage";
import { HelpOverlay } from "./HelpOverlay";
import { IntroOverlay } from "./IntroOverlay";
import { JournalPanel } from "./JournalPanel";
import { MapPanel } from "./MapPanel";
import { RadioPanel } from "./RadioPanel";
import { SettingsPanel } from "./SettingsPanel";
import { VoicesPanel } from "./VoicesPanel";

export function OverlayLayer() {
  const overlay = useGame((s) => s.overlay);
  if (!overlay) return null;
  switch (overlay) {
    case "intro":
      return <IntroOverlay />;
    case "help":
      return <HelpOverlay />;
    case "evidence":
      return <EvidenceBoard />;
    case "journal":
      return <JournalPanel />;
    case "map":
      return <MapPanel />;
    case "settings":
      return <SettingsPanel />;
    case "voices":
      return <VoicesPanel />;
    case "credits":
      return <CreditsPanel />;
    case "endingGallery":
      return <EndingGallery />;
    case "archiveLock":
      return <ArchiveLockOverlay />;
    case "clock":
      return <ClockOverlay />;
    case "final":
      return <FinalPage />;
    case "radio":
      return <RadioPanel />;
    default:
      return null;
  }
}
