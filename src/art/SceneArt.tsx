import type { Phase, SceneId } from "../game/types";
import { ArchiveScene } from "./scenes/ArchiveScene";
import { BasementScene } from "./scenes/BasementScene";
import { CorridorScene } from "./scenes/CorridorScene";
import { CounterScene } from "./scenes/CounterScene";
import { DutyScene } from "./scenes/DutyScene";
import { Floor3Scene } from "./scenes/Floor3Scene";
import { GateScene } from "./scenes/GateScene";
import { LobbyScene } from "./scenes/LobbyScene";
import { RoofScene } from "./scenes/RoofScene";

export function SceneArt({
  scene,
  phase,
  flags,
}: {
  scene: SceneId;
  phase: Phase;
  flags: Record<string, boolean>;
}) {
  const props = { phase, flags };
  switch (scene) {
    case "gate":
      return <GateScene {...props} />;
    case "lobby":
      return <LobbyScene {...props} />;
    case "counter":
      return <CounterScene {...props} />;
    case "corridor":
      return <CorridorScene {...props} />;
    case "archive":
      return <ArchiveScene {...props} />;
    case "basement":
      return <BasementScene {...props} />;
    case "floor3":
      return <Floor3Scene {...props} />;
    case "duty":
      return <DutyScene {...props} />;
    case "roof":
      return <RoofScene {...props} />;
  }
}
