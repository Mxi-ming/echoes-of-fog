import { useEffect, useRef, useState } from "react";
import { SceneArt } from "../art/SceneArt";
import { getHotspotsForScene, hotspotLabel } from "../data/hotspots";
import { audio } from "../game/audio";
import { useGame } from "../game/store";
import { FogLayer, MotesLayer, RainLayer } from "./Atmosphere";
import { MOBILE_QUERY, useMediaQuery } from "./useMediaQuery";

const RAIN: Record<string, number> = { gate: 1, corridor: 0.48, roof: 0.8 };
const MUTES_BY_SCENE = new Set(["archive", "duty", "counter"]);
const FOG_BY_SCENE: Record<string, "teal" | "warm" | "cold" | undefined> = {
  gate: "teal",
  floor3: "teal",
  roof: "cold",
};

export function StageViewport() {
  const scene = useGame((s) => s.scene);
  const phase = useGame((s) => s.phase);
  const flags = useGame((s) => s.flags);
  const hotspots = getHotspotsForScene(useGame.getState(), scene);
  const selectedItem = useGame((s) => s.selectedItem);
  const hotspotGuide = useGame((s) => s.settings.hotspotGuide);
  const flashTick = useGame((s) => s.flashTick);
  const isMobile = useMediaQuery(MOBILE_QUERY);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const measure = () => setSize({ w: el.clientWidth, h: el.clientHeight });
    measure();
    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(measure);
      ro.observe(el);
      return () => ro.disconnect();
    }
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    if (!isMobile) return;
    const el = scrollRef.current;
    if (!el) return;
    const raf = window.requestAnimationFrame(() => {
      el.scrollLeft = Math.max(0, (el.scrollWidth - el.clientWidth) / 2);
    });
    return () => window.cancelAnimationFrame(raf);
  }, [scene, isMobile]);

  const artSize = isMobile
    ? undefined
    : {
        width: size.w > 0 && size.h > 0 ? Math.min(size.w, size.h * 1.6) : undefined,
        height: size.w > 0 && size.h > 0 ? Math.min(size.h, size.w / 1.6) : undefined,
      };

  const rain = RAIN[scene];
  const fog = FOG_BY_SCENE[scene];

  return (
    <div
      ref={frameRef}
      className={`stage-viewport stage-scene-${scene} ${isMobile ? "stage-mobile" : "stage-desktop"} ${hotspotGuide ? "guide-on" : "guide-off"} ${selectedItem ? "using-item" : ""}`}
      data-phase={phase}
    >
      <div className="stage-scroller" ref={scrollRef}>
        <div className={`art-space scene-frame-${scene}`} style={artSize}>
          <SceneArt scene={scene} phase={phase} flags={flags} />
          {rain ? <RainLayer intensity={rain} /> : null}
          {fog ? <FogLayer tone={fog} /> : null}
          {MUTES_BY_SCENE.has(scene) ? <MotesLayer /> : null}
          <div className="stage-edge-shade" aria-hidden="true" />

          {hotspots.map((def) => {
            const [x, y, w, h] = def.rect;
            const label = hotspotLabel(def, useGame.getState());
            const left = ((x + w / 2) / 1600) * 100;
            const top = ((y + h / 2) / 1000) * 100;
            const width = (w / 1600) * 100;
            const height = (h / 1000) * 100;
            return (
              <button
                key={def.id}
                className={`hotspot-label hotspot-${def.tone ?? "ink"} ${selectedItem ? "hotspot-using" : ""}`}
                style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }}
                aria-label={`${def.verb ?? "调查"}：${label}`}
                title={`${def.verb ?? "调查"} · ${label}`}
                onClick={(e) => {
                  e.stopPropagation();
                  audio.ui("tap");
                  useGame.getState().clickHotspot(def.id);
                }}
              >
                <span className="hotspot-dot" aria-hidden="true" />
                <span className="hotspot-tag">
                  <span className="hotspot-verb">{def.verb ?? "调查"}</span>
                  {label}
                </span>
              </button>
            );
          })}

          {flashTick > 0 ? <div key={flashTick} className="stage-flash" aria-hidden="true" /> : null}
        </div>
      </div>
      <div className="stage-grain" aria-hidden="true" />
    </div>
  );
}
