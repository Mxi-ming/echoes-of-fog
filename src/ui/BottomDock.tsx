import { ItemIcon } from "../art/ItemIcon";
import { ITEMS, type ItemId } from "../data/items";
import { audio } from "../game/audio";
import { useGame } from "../game/store";
import { IconClose } from "./Icons";

export function BottomDock() {
  const items = useGame((s) => s.items);
  const selectedItem = useGame((s) => s.selectedItem);
  const selectItem = useGame((s) => s.selectItem);
  const combineItems = useGame((s) => s.combineItems);
  const openOverlay = useGame((s) => s.openOverlay);
  const selected = selectedItem ? ITEMS[selectedItem] : null;

  function pick(id: ItemId) {
    // 回响电台是“打开界面”的道具：没有拿在手上的东西时，点它直接接通电台。
    if (!selectedItem && id === "radio") {
      audio.ui("page");
      openOverlay("radio");
      return;
    }
    if (selectedItem && selectedItem !== id) {
      const result = combineItems(selectedItem, id);
      if (!result) {
        audio.ui("error");
        // 如果拼不上，不强行切换选择；让玩家可以点已选物品放下或再选另一件。
      }
      return;
    }
    audio.ui("tap");
    selectItem(id);
  }

  return (
    <footer className="bottom-dock" aria-label="随身物品">
      {selected ? (
        <div className="selected-strip">
          <span className="selected-badge">已拿在手上</span>
          <strong>{selected.name}</strong>
          <span className="selected-desc">{selected.description}</span>
          <span className="selected-help">点场景使用 · 点另一件物品组合 · 再点它放下</span>
          <button
            className="icon-btn selected-putdown"
            onClick={() => selectItem(selectedItem)}
            aria-label={`放下${selected.name}`}
            title="放下"
          >
            <IconClose size={16} />
          </button>
        </div>
      ) : null}
      <div className="dock-row">
        <div className="dock-label">
          <span className="dock-eyebrow">随身手记</span>
          <strong>物品 {items.length}</strong>
        </div>
        <div className="inventory-scroll">
          {items.length === 0 ? (
            <p className="inventory-empty">手记里还没有可以带走的东西。先看看四周。</p>
          ) : (
            <div className="inventory-strip" role="list" aria-label="物品列表">
              {items.map((rawId) => {
                const id = rawId as ItemId;
                const item = ITEMS[id];
                const active = selectedItem === id;
                return (
                  <button
                    key={id}
                    role="listitem"
                    className={`item-chip ${active ? "is-selected" : ""}`}
                    aria-pressed={active}
                    aria-label={`${item.name}：${item.description}`}
                    title={`${item.name} — ${item.description}`}
                    onClick={() => pick(id)}
                  >
                    <span className="item-chip-art">
                      <ItemIcon id={id} />
                    </span>
                    <span className="item-chip-name">{item.name}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
        <div className="dock-legend desktop-only">
          <span>点物品：拿在手上</span>
          <span>再点另一件：试着组合</span>
        </div>
      </div>
    </footer>
  );
}
