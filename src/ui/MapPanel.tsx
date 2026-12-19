import type { SceneId } from "../game/types";
import { isSceneUnlocked } from "../game/state";
import { audio } from "../game/audio";
import { useGame } from "../game/store";
import { IconArrowRight, IconLock } from "./Icons";
import { OverlayFrame } from "./OverlayFrame";

interface NodeDef {
  id: SceneId;
  name: string;
  note: string;
}

const TIERS: { id: string; label: string; sub: string; nodes: NodeDef[] }[] = [
  {
    id: "3f",
    label: "3F",
    sub: "三层 · 阁楼回廊",
    nodes: [
      { id: "floor3", name: "三层回廊", note: "二更后出现的窄门" },
      { id: "duty", name: "值班室", note: "铜钥匙 · 三更后" },
      { id: "roof", name: "天台", note: "铁盒与录音机" },
    ],
  },
  {
    id: "2f",
    label: "2F",
    sub: "二层 · 旧刊与档案",
    nodes: [
      { id: "archive", name: "档案室", note: "1999 年的卷号抽屉" },
      { id: "corridor", name: "二楼走廊", note: "划痕墙 · 张明" },
    ],
  },
  {
    id: "1f",
    label: "1F",
    sub: "一层 · 大厅与借阅台",
    nodes: [
      { id: "gate", name: "雨门", note: "旧馆侧门外" },
      { id: "lobby", name: "大厅", note: "停摆的旧钟" },
      { id: "counter", name: "借阅台", note: "值班表与陈老师" },
    ],
  },
  {
    id: "b1",
    label: "B1",
    sub: "地下 · 水与配电",
    nodes: [{ id: "basement", name: "地下室", note: "纸箱、铁链、配电箱" }],
  },
];

export function MapPanel() {
  const state = useGame((s) => s);
  const close = useGame((s) => s.closeOverlay);
  const travel = useGame((s) => s.travel);

  return (
    <OverlayFrame
      title="旧馆平面图"
      kicker="四层 · 同一夜"
      subtitle="所有亮着的房间都可以直接过去；已经去过的地方不会关门，物品和证物也不会留在原地。"
      onClose={close}
      size="large"
    >
      <div className="floor-map">
        <div className="map-spine" aria-hidden="true" />
        {TIERS.map((tier) => (
          <section className="map-tier" key={tier.id}>
            <div className="map-tier-label">
              <span>{tier.label}</span>
              <small>{tier.sub}</small>
            </div>
            <div className="map-tier-rooms">
              {tier.nodes.map((node) => {
                const unlocked = isSceneUnlocked(state, node.id);
                const here = state.scene === node.id;
                return (
                  <button
                    key={node.id}
                    className={`map-room ${here ? "is-here" : ""} ${unlocked ? "" : "is-locked"}`}
                    disabled={!unlocked}
                    onClick={() => {
                      if (!unlocked) return;
                      audio.ui("page");
                      travel(node.id);
                    }}
                    title={unlocked ? `前往${node.name}` : "这扇门现在还走不通"}
                  >
                    <span className="map-room-name">
                      {node.name}
                      {here ? <em>你在这里</em> : null}
                    </span>
                    <span className="map-room-note">{unlocked ? node.note : "尚未走到"}</span>
                    <span className="map-room-icon" aria-hidden="true">
                      {unlocked ? <IconArrowRight size={18} /> : <IconLock size={17} />}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </div>
      <p className="map-foot">
        初更修好旧钟并留下姓名拓片、划痕照片后，就能拨向二更；二更的地室与三层靠钟声、钥匙与光自己现身。
        所有已经出现的房间，在三更以后仍可回看。
      </p>
    </OverlayFrame>
  );
}
