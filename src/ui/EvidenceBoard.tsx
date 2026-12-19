import { memo, useCallback, useMemo, useRef, useState } from "react";
import type { MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent } from "react";
import { EvidenceArt } from "../art/EvidenceArt";
import {
  CATEGORY_LABEL,
  EVIDENCE,
  EVIDENCE_IDS,
  EVIDENCE_LINKS,
  INSIGHTS,
  RELATION_INFO,
  type EvidenceId,
  type InsightId,
} from "../data/evidence";
import { audio } from "../game/audio";
import { useGame } from "../game/store";
import { MOBILE_QUERY, useMediaQuery } from "./useMediaQuery";
import { RELATIONS, type Relation } from "../game/types";
import { IconCheck, IconSpark } from "./Icons";
import { OverlayFrame } from "./OverlayFrame";
import {
  BOARD_H,
  BOARD_LAYOUT_STORAGE_KEY,
  BOARD_W,
  CARD_H,
  CARD_W,
  DEFAULT_BOARD_POSITIONS,
  LABEL_H,
  LABEL_W,
  boardPositionsEqual,
  clampBoardPosition,
  computeThreadGeometry,
  parseStoredBoardPositions,
  type BoardPositions,
  type ThreadGeometry,
} from "./evidenceGeometry";

const REL_COLOR: Record<Relation, string> = {
  矛盾: "#dc7961",
  同源: "#edbd6f",
  指向: "#8ac9bd",
  印证: "#f0e3c4",
};
const REL_DASH: Record<Relation, string | undefined> = {
  矛盾: undefined,
  同源: "10 6",
  指向: "2 6",
  印证: "1 7",
};

const CATEGORY_MARK: Record<string, string> = {
  official: "档",
  private: "物",
  trace: "痕",
  scene: "景",
  object: "证",
  memory: "忆",
  testimony: "言",
};

type BoardMode = "board" | "list";

type DragSession = {
  id: EvidenceId;
  pointerId: number;
  startX: number;
  startY: number;
  origin: { x: number; y: number };
  boardWidth: number;
  boardHeight: number;
  moved: boolean;
};

function readSavedPositions(): BoardPositions {
  try {
    if (typeof window !== "undefined") {
      return parseStoredBoardPositions(window.localStorage.getItem(BOARD_LAYOUT_STORAGE_KEY));
    }
  } catch {
    // 本地存储被禁用时仍可在内存中拖动，不阻断证据板。
  }
  return { ...DEFAULT_BOARD_POSITIONS };
}

function persistPositions(positions: BoardPositions): void {
  try {
    window.localStorage.setItem(BOARD_LAYOUT_STORAGE_KEY, JSON.stringify(positions));
  } catch {
    // 无痕模式 / 配额满：保持本次会话内的拖动结果即可。
  }
}

interface EvidenceCardViewProps {
  id: EvidenceId;
  x: number;
  y: number;
  picked: boolean;
  first: boolean;
  second: boolean;
  hasThread: boolean;
  threadCount: number;
  dragging: boolean;
  related: boolean;
  onCardClick: (event: ReactMouseEvent<HTMLButtonElement>) => void;
  onCardPointerDown: (event: ReactPointerEvent<HTMLButtonElement>) => void;
  onCardPointerMove: (event: ReactPointerEvent<HTMLButtonElement>) => void;
  onCardPointerUp: (event: ReactPointerEvent<HTMLButtonElement>) => void;
  onCardPointerCancel: (event: ReactPointerEvent<HTMLButtonElement>) => void;
  onCardPointerEnter: (event: ReactPointerEvent<HTMLButtonElement>) => void;
  onCardPointerLeave: (event: ReactPointerEvent<HTMLButtonElement>) => void;
}

const EvidenceCardView = memo(function EvidenceCardView({
  id,
  x,
  y,
  picked,
  first,
  second,
  hasThread,
  threadCount,
  dragging,
  related,
  onCardClick,
  onCardPointerDown,
  onCardPointerMove,
  onCardPointerUp,
  onCardPointerCancel,
  onCardPointerEnter,
  onCardPointerLeave,
}: EvidenceCardViewProps) {
  const ev = EVIDENCE[id];
  const cls = ["evidence-card"];
  if (picked) cls.push("is-picked");
  if (first) cls.push("is-first");
  if (second) cls.push("is-second");
  if (hasThread) cls.push("has-thread");
  if (dragging) cls.push("is-dragging");
  if (related) cls.push("is-related");
  return (
    <button
      type="button"
      data-evidence-id={id}
      className={cls.join(" ")}
      style={{
        left: `${(x / BOARD_W) * 100}%`,
        top: `${(y / BOARD_H) * 100}%`,
        width: `${(CARD_W / BOARD_W) * 100}%`,
        height: `${(CARD_H / BOARD_H) * 100}%`,
      }}
      onClick={onCardClick}
      onPointerDown={onCardPointerDown}
      onPointerMove={onCardPointerMove}
      onPointerUp={onCardPointerUp}
      onPointerCancel={onCardPointerCancel}
      onPointerEnter={onCardPointerEnter}
      onPointerLeave={onCardPointerLeave}
      aria-pressed={picked}
      aria-label={`${ev.name}。${ev.brief} 可以按住卡片或图钉拖动来重新排布。`}
      title="点击选为配对；按住卡片拖动可摆到任意位置"
    >
      <span className="evidence-card-art">
        <EvidenceArt id={id} />
      </span>
      <span className="evidence-card-copy">
        <small>{CATEGORY_LABEL[ev.category]}</small>
        <strong>{ev.shortName}</strong>
      </span>
      <span className="evidence-pin" aria-hidden="true" />
      {threadCount > 0 ? (
        <span className="evidence-thread-count" aria-hidden="true">
          {threadCount}
        </span>
      ) : null}
    </button>
  );
});

function ThreadPaths({
  threads,
  focusIds,
  overlay = false,
}: {
  threads: ThreadGeometry[];
  focusIds: Set<EvidenceId>;
  overlay?: boolean;
}) {
  const hasFocus = focusIds.size > 0;
  const visible = overlay
    ? threads.filter((t) => focusIds.has(t.a) || focusIds.has(t.b))
    : threads;
  return (
    <>
      {visible.map((thread) => {
        const active = focusIds.has(thread.a) || focusIds.has(thread.b);
        const color = REL_COLOR[thread.relation];
        const label = INSIGHTS[thread.insight as InsightId];
        return (
          <g
            key={`${overlay ? "focus-" : ""}${thread.insight}`}
            className={`thread-group ${hasFocus ? (active ? "is-active" : "is-dim") : ""}`}
            data-thread={overlay ? "focus" : "base"}
            data-insight={thread.insight}
            data-relation={thread.relation}
          >
            <title>
              {EVIDENCE[thread.a].shortName} × {EVIDENCE[thread.b].shortName} · {thread.relation}
              {label ? `：${label.title}` : ""}
            </title>
            <path
              className="thread-shadow"
              d={thread.path}
              fill="none"
              stroke="#061012"
              strokeWidth={overlay ? 8 : 6.5}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              opacity={overlay ? 0.58 : 0.74}
            />
            <path
              className="thread-path"
              d={thread.path}
              fill="none"
              stroke={color}
              strokeWidth={overlay ? 4.4 : 3.2}
              strokeDasharray={REL_DASH[thread.relation]}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
            {!overlay ? (
              <>
                <circle
                  cx={thread.p1.x}
                  cy={thread.p1.y}
                  r="4.8"
                  fill={color}
                  stroke="#081314"
                  strokeWidth="1.4"
                />
                <circle
                  cx={thread.p2.x}
                  cy={thread.p2.y}
                  r="4.8"
                  fill={color}
                  stroke="#081314"
                  strokeWidth="1.4"
                />
              </>
            ) : null}
          </g>
        );
      })}
    </>
  );
}

export function EvidenceBoard() {
  const state = useGame((s) => s);
  const close = useGame((s) => s.closeOverlay);
  const connect = useGame((s) => s.connectEvidence);
  const [mode, setMode] = useState<BoardMode>(() =>
    typeof window !== "undefined" && window.innerWidth < 1100 ? "list" : "board",
  );
  const isPhone = useMediaQuery(MOBILE_QUERY);
  const [selectedA, setSelectedA] = useState<EvidenceId | null>(null);
  const [selectedB, setSelectedB] = useState<EvidenceId | null>(null);
  const [positions, setPositions] = useState<BoardPositions>(readSavedPositions);
  const positionsRef = useRef(positions);
  const [draggingId, setDraggingId] = useState<EvidenceId | null>(null);
  const [hoverId, setHoverId] = useState<EvidenceId | null>(null);
  const dragRef = useRef<DragSession | null>(null);
  const suppressClickRef = useRef(false);
  const boardRef = useRef<HTMLDivElement | null>(null);

  const owned = useMemo(
    () => EVIDENCE_IDS.filter((id) => state.evidence.includes(id)),
    [state.evidence],
  );

  const ownedInsights = useMemo(
    () =>
      state.insights
        .map((id) => INSIGHTS[id as InsightId])
        .filter(Boolean)
        .sort((a, b) => Number(b.core) - Number(a.core)),
    [state.insights],
  );
  const coreTotal = EVIDENCE_LINKS.filter((l) => INSIGHTS[l.insight].core).length;
  const coreDone = state.insights.filter((id) => INSIGHTS[id as InsightId]?.core).length;

  const threadCounts = useMemo(() => {
    const map: Partial<Record<EvidenceId, number>> = {};
    for (const edge of state.edges) {
      const a = edge.a as EvidenceId;
      const b = edge.b as EvidenceId;
      if (a in EVIDENCE) map[a] = (map[a] ?? 0) + 1;
      if (b in EVIDENCE) map[b] = (map[b] ?? 0) + 1;
    }
    return map;
  }, [state.edges]);

  const threads = useMemo(
    () => computeThreadGeometry(state.edges, positions, owned),
    [state.edges, positions, owned],
  );

  const activeFocus = draggingId ?? hoverId;
  const focusIds = useMemo(() => {
    const set = new Set<EvidenceId>();
    if (activeFocus) {
      set.add(activeFocus);
    } else {
      if (selectedA) set.add(selectedA);
      if (selectedB) set.add(selectedB);
    }
    return set;
  }, [activeFocus, selectedA, selectedB]);
  const hasThreadFocus = focusIds.size > 0 && threads.some((t) => focusIds.has(t.a) || focusIds.has(t.b));
  const relatedIds = useMemo(() => {
    const set = new Set<EvidenceId>();
    for (const id of focusIds) set.add(id);
    for (const thread of threads) {
      if (focusIds.has(thread.a) || focusIds.has(thread.b)) {
        set.add(thread.a);
        set.add(thread.b);
      }
    }
    return set;
  }, [focusIds, threads]);

  const hasCustomLayout = !boardPositionsEqual(positions, DEFAULT_BOARD_POSITIONS);

  const updatePositions = useCallback((next: BoardPositions) => {
    positionsRef.current = next;
    setPositions(next);
  }, []);

  const pick = useCallback((id: EvidenceId) => {
    audio.ui("tap");
    if (!selectedA) {
      setSelectedA(id);
      setSelectedB(null);
      return;
    }
    if (selectedA === id) {
      setSelectedA(null);
      setSelectedB(null);
      return;
    }
    if (!selectedB) {
      setSelectedB(id);
      return;
    }
    setSelectedA(id);
    setSelectedB(null);
  }, [selectedA, selectedB]);

  function cancelPair() {
    setSelectedA(null);
    setSelectedB(null);
  }

  function chooseRelation(rel: Relation) {
    if (!selectedA || !selectedB) return;
    const result = connect(selectedA, selectedB, rel);
    if (result.ok) {
      audio.ui("stamp");
      cancelPair();
    } else {
      audio.ui("error");
    }
  }

  function resetPositions() {
    if (!hasCustomLayout) return;
    audio.ui("page");
    updatePositions({ ...DEFAULT_BOARD_POSITIONS });
    persistPositions(positionsRef.current);
    setHoverId(null);
    setDraggingId(null);
  }

  const onCardClick = useCallback((event: ReactMouseEvent<HTMLButtonElement>) => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      return;
    }
    const id = event.currentTarget.dataset.evidenceId as EvidenceId | undefined;
    if (id) pick(id);
  }, [pick]);

  const onCardPointerDown = useCallback((event: ReactPointerEvent<HTMLButtonElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    // 触屏上卡片主体留给“滑动平移”；只有按住卡片上方的图钉才是拖卡，避免把滚动全堵死。
    if (event.pointerType === "touch" && !(event.target as Element | null)?.closest?.(".evidence-pin")) return;
    const id = event.currentTarget.dataset.evidenceId as EvidenceId | undefined;
    const board = boardRef.current;
    if (!id || !board) return;
    const rect = board.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    suppressClickRef.current = false;
    dragRef.current = {
      id,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      origin: positionsRef.current[id],
      boardWidth: rect.width,
      boardHeight: rect.height,
      moved: false,
    };
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // 某些浏览器在鼠标未按下时不允许 capture；拖动仍由普通事件完成。
    }
    if (event.pointerType === "mouse") setHoverId(id);
  }, []);

  const onCardPointerMove = useCallback((event: ReactPointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    if (!drag.moved && Math.hypot(dx, dy) < 5) return;
    drag.moved = true;
    setDraggingId(drag.id);
    event.preventDefault();
    const nextPos = clampBoardPosition({
      x: drag.origin.x + (dx / drag.boardWidth) * BOARD_W,
      y: drag.origin.y + (dy / drag.boardHeight) * BOARD_H,
    });
    updatePositions({ ...positionsRef.current, [drag.id]: nextPos });
  }, [updatePositions]);

  const finishDrag = useCallback((event: ReactPointerEvent<HTMLButtonElement>, cancelled: boolean) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    dragRef.current = null;
    if (cancelled) {
      updatePositions({ ...positionsRef.current, [drag.id]: drag.origin });
      suppressClickRef.current = false;
    } else if (drag.moved) {
      suppressClickRef.current = true;
      persistPositions(positionsRef.current);
    }
    if (event.pointerType !== "mouse") setHoverId(null);
    setDraggingId(null);
    try {
      event.currentTarget.releasePointerCapture(event.pointerId);
    } catch {
      // ignore
    }
  }, [updatePositions]);

  const onCardPointerUp = useCallback((event: ReactPointerEvent<HTMLButtonElement>) => {
    finishDrag(event, false);
  }, [finishDrag]);

  const onCardPointerCancel = useCallback((event: ReactPointerEvent<HTMLButtonElement>) => {
    finishDrag(event, true);
  }, [finishDrag]);

  const onCardPointerEnter = useCallback((event: ReactPointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== "mouse" || dragRef.current) return;
    const id = event.currentTarget.dataset.evidenceId as EvidenceId | undefined;
    if (id) setHoverId(id);
  }, []);

  const onCardPointerLeave = useCallback((event: ReactPointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== "mouse" || dragRef.current) return;
    const id = event.currentTarget.dataset.evidenceId as EvidenceId | undefined;
    if (id) setHoverId((current) => (current === id ? null : current));
  }, []);

  const pairNameA = selectedA ? EVIDENCE[selectedA].shortName : "";
  const pairNameB = selectedB ? EVIDENCE[selectedB].shortName : "";

  return (
    <OverlayFrame
      title="证据板"
      kicker="把同一晚的纸，钉在一起"
      subtitle="先点一张，再点一张；按住卡片可拖动。把缠在一起的线拉开，再告诉这块板：它们是互相打脸，还是同出一个来路？"
      onClose={close}
      size="board"
      variant="dark"
      className="evidence-frame"
    >
      <div className="evidence-header-row">
        <div className="evidence-progress">
          <span>证物 <strong>{owned.length}</strong> / 13</span>
          <span>系线 <strong>{state.edges.length}</strong> / 15</span>
          <span>主线推论 <strong>{coreDone}</strong> / {coreTotal}</span>
          <span>旁证 <strong>{state.insights.length - coreDone}</strong></span>
        </div>
        <div className="evidence-header-actions">
          {mode === "board" ? (
            <button
              type="button"
              className="text-btn evidence-reset-btn"
              onClick={resetPositions}
              disabled={!hasCustomLayout}
              title="把所有卡片放回初始格子"
            >
              复位排布
            </button>
          ) : null}
          <div className="evidence-mode-switch" role="tablist" aria-label="证据板视图">
            <button
              role="tab"
              aria-selected={mode === "board"}
              className={mode === "board" ? "is-on" : ""}
              onClick={() => setMode("board")}
            >
              画布
            </button>
            <button
              role="tab"
              aria-selected={mode === "list"}
              className={mode === "list" ? "is-on" : ""}
              onClick={() => setMode("list")}
            >
              列表 / 大图
            </button>
          </div>
        </div>
      </div>

      <div className={`evidence-toolbar ${selectedA ? "has-pick" : ""} ${selectedB ? "has-pair" : ""}`}>
        {!selectedA ? (
          <p className="evidence-instruction">
            <IconSpark size={17} />{" "}
            {isPhone
              ? "先点一张证物卡；按住卡片上方的红图钉可拖动排布，在空白处滑动可平移画布。"
              : "先点一张证物卡；按住卡片拖到任意位置，可以把缠在一起的线拉开。"}
          </p>
        ) : !selectedB ? (
          <div className="evidence-pick-state">
            <span className="pick-chip">{EVIDENCE[selectedA].name}</span>
            <p>已拿起第一张。再点另一张，看看它们能不能对上。拖动卡片（手机按图钉）不会打断选择。</p>
            <button className="text-btn" onClick={cancelPair}>换一张 / 取消</button>
          </div>
        ) : (
          <div className="evidence-pair-state">
            <div className="pair-label">
              <span className="pick-chip">{pairNameA}</span>
              <span className="pair-x">×</span>
              <span className="pick-chip">{pairNameB}</span>
              <button className="text-btn" onClick={cancelPair}>取消</button>
            </div>
            <div className="relation-picker" role="group" aria-label="选择关系线型">
              <span className="relation-lead">把它们连起来：</span>
              {RELATIONS.map((rel) => (
                <button
                  key={rel}
                  className={`relation-btn relation-${rel}`}
                  onClick={() => chooseRelation(rel)}
                  title={RELATION_INFO[rel].long}
                >
                  <i aria-hidden="true" style={{ background: REL_COLOR[rel] }} />
                  <strong>{rel}</strong>
                  <small>{RELATION_INFO[rel].text}</small>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="evidence-layout">
        <div className="evidence-main">
          {mode === "board" ? (
            <div className="evidence-board-scroll">
              <div
                ref={boardRef}
                className={`evidence-board ${draggingId ? "is-dragging" : ""} ${hasThreadFocus ? "has-thread-focus" : ""}`}
                style={{ aspectRatio: `${BOARD_W} / ${BOARD_H}`, minWidth: 980 }}
              >
                <svg
                  className="evidence-threads evidence-threads-under"
                  viewBox={`0 0 ${BOARD_W} ${BOARD_H}`}
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <ThreadPaths threads={threads} focusIds={focusIds} />
                </svg>

                {owned.map((id) => {
                  const pos = positions[id];
                  return (
                    <EvidenceCardView
                      key={id}
                      id={id}
                      x={pos.x}
                      y={pos.y}
                      picked={selectedA === id || selectedB === id}
                      first={selectedA === id}
                      second={selectedB === id}
                      hasThread={(threadCounts[id] ?? 0) > 0}
                      threadCount={threadCounts[id] ?? 0}
                      dragging={draggingId === id}
                      related={hasThreadFocus && relatedIds.has(id)}
                      onCardClick={onCardClick}
                      onCardPointerDown={onCardPointerDown}
                      onCardPointerMove={onCardPointerMove}
                      onCardPointerUp={onCardPointerUp}
                      onCardPointerCancel={onCardPointerCancel}
                      onCardPointerEnter={onCardPointerEnter}
                      onCardPointerLeave={onCardPointerLeave}
                    />
                  );
                })}

                {hasThreadFocus ? (
                  <svg
                    className="evidence-threads evidence-threads-focus"
                    viewBox={`0 0 ${BOARD_W} ${BOARD_H}`}
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <ThreadPaths threads={threads} focusIds={focusIds} overlay />
                  </svg>
                ) : null}

                <svg
                  className="evidence-threads evidence-threads-labels"
                  viewBox={`0 0 ${BOARD_W} ${BOARD_H}`}
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  {threads.map((thread) => {
                    const active = focusIds.has(thread.a) || focusIds.has(thread.b);
                    const color = REL_COLOR[thread.relation];
                    return (
                      <g
                        key={`label-${thread.insight}`}
                        className={`thread-label-group ${hasThreadFocus ? (active ? "is-active" : "is-dim") : ""}`}
                        data-label-for={thread.insight}
                        data-relation={thread.relation}
                      >
                        {thread.label.leader ? (
                          <line
                            x1={thread.label.anchorX}
                            y1={thread.label.anchorY}
                            x2={thread.label.x}
                            y2={thread.label.y}
                            stroke={color}
                            strokeWidth="1.25"
                            opacity="0.68"
                            vectorEffect="non-scaling-stroke"
                          />
                        ) : null}
                        <rect
                          x={thread.label.x - LABEL_W / 2}
                          y={thread.label.y - LABEL_H / 2}
                          width={LABEL_W}
                          height={LABEL_H}
                          rx="4"
                          fill="#0b1719"
                          fillOpacity="0.94"
                          stroke={color}
                          strokeWidth="1.25"
                          vectorEffect="non-scaling-stroke"
                        />
                        <text
                          x={thread.label.x}
                          y={thread.label.y + 1}
                          textAnchor="middle"
                          dominantBaseline="middle"
                          fontSize="13.5"
                          fill={color}
                          className="thread-label-text"
                        >
                          {thread.relation}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          ) : (
            <div className="evidence-list">
              {owned.length === 0 ? (
                <p className="journal-empty">还没有证物。先回旧馆里，看看那些纸和物。</p>
              ) : null}
              {owned.map((id) => {
                const ev = EVIDENCE[id];
                const picked = selectedA === id || selectedB === id;
                return (
                  <button
                    type="button"
                    key={id}
                    className={`evidence-list-item ${picked ? "is-picked" : ""}`}
                    onClick={() => pick(id)}
                    aria-pressed={picked}
                  >
                    <span className="evidence-list-art">
                      {isPhone ? (
                        <span className={`evidence-list-stamp cat-${ev.category}`}>
                          <i aria-hidden="true">{CATEGORY_MARK[ev.category] ?? "纸"}</i>
                          <small>{CATEGORY_LABEL[ev.category]}</small>
                        </span>
                      ) : (
                        <EvidenceArt id={id} />
                      )}
                    </span>
                    <span className="evidence-list-copy">
                      <small>{CATEGORY_LABEL[ev.category]} · {ev.source}</small>
                      <strong>{ev.name}</strong>
                      <span>{ev.description}</span>
                    </span>
                    {picked ? <span className="evidence-list-check"><IconCheck size={17} /></span> : null}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <aside className="evidence-aside" aria-label="线型说明与已得推论">
          <section className="relation-legend">
            <h3>四根线，不是四个按钮</h3>
            {RELATIONS.map((rel) => (
              <div className="legend-row" key={rel}>
                <i aria-hidden="true" style={{ background: REL_COLOR[rel] }} />
                <div>
                  <strong>{rel}</strong>
                  <p>{RELATION_INFO[rel].long}</p>
                </div>
              </div>
            ))}
          </section>
          <section className="evidence-insight-panel">
            <h3>已经系上的推论 <span>{ownedInsights.length}</span></h3>
            {ownedInsights.length === 0 ? (
              <p className="evidence-aside-empty">
                一对证据只能系一根对的线。错了不扣东西；红线会告诉你哪些话终于站到了一起。
              </p>
            ) : (
              <div className="evidence-insights-scroll">
                {ownedInsights.map((ins) => (
                  <article key={ins.id} className={`evidence-insight ${ins.core ? "is-core" : "is-side"}`}>
                    <span>{ins.core ? "主线" : "旁证"}</span>
                    <strong>{ins.title}</strong>
                    <p>{ins.text}</p>
                  </article>
                ))}
              </div>
            )}
          </section>
        </aside>
      </div>

      <div className="evidence-foot">
        <span>
          鼠标：按住任意卡片拖动。触屏：按住卡片上方的红图钉拖动；在空白处滑动可平移画布。位置保存在本机，
          拉开卡片后连线与标签实时重算。“复位排布”回到初始格子。
        </span>
        <span>正确配对会保存下来；错线型只提示，不扣证物。共 {EVIDENCE_LINKS.length} 条有效关联。</span>
      </div>
    </OverlayFrame>
  );
}
