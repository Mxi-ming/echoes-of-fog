import type { Phase } from "../../game/types";

/** 所有场景插画的统一入参；场景不直接处理点击，热点层由 UI 叠加。 */
export interface SceneArtProps {
  phase: Phase;
  flags: Record<string, boolean>;
}
