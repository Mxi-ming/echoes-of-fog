import { useGame } from "../game/store";
import { createCoreState, startNewRun } from "../game/state";
import type { CoreState } from "../game/types";

export function freshGame(overrides: Partial<CoreState> = {}) {
  const base = startNewRun(createCoreState());
  useGame.setState({
    ...base,
    ...overrides,
    screen: "game",
    dialogue: null,
    overlay: null,
    conversation: null,
    selectedItem: null,
    notice: null,
    confirm: null,
    phaseBanner: null,
    flashTick: 0,
    radioBusy: false,
  });
  return useGame;
}

export function clearDialogue(): void {
  let guard = 0;
  while (useGame.getState().dialogue && guard++ < 50) {
    useGame.getState().skipDialogue();
  }
}

export function tap(hotspotId: string): void {
  useGame.getState().clickHotspot(hotspotId);
  clearDialogue();
}

export function useOn(item: string, hotspotId: string): void {
  useGame.getState().selectItem(item as never);
  useGame.getState().clickHotspot(hotspotId);
  clearDialogue();
}

export function combine(a: string, b: string): boolean {
  const ok = useGame.getState().combineItems(a as never, b as never);
  clearDialogue();
  return ok;
}

export function travel(scene: string): void {
  useGame.getState().travel(scene as never);
  clearDialogue();
}

export function chooseTopic(topicId: string): void {
  useGame.getState().chooseTopic(topicId);
  clearDialogue();
}
