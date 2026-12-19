import { useEffect, useRef, useState } from "react";
import { VOICE_LIST, type VoiceEntry } from "../data/voices";
import { audio } from "../game/audio";
import { useGame } from "../game/store";
import { IconPause, IconPlay } from "./Icons";
import { OverlayFrame } from "./OverlayFrame";
import { SpeakerSeal } from "./SpeakerSeal";

const SPEAKERS: Array<"全部" | VoiceEntry["speaker"]> = ["全部", "老周", "陈老师", "张明", "林晚"];

export function VoicesPanel() {
  const close = useGame((s) => s.closeOverlay);
  const voiceEnabled = useGame((s) => s.settings.voice);
  const [filter, setFilter] = useState<(typeof SPEAKERS)[number]>("全部");
  const [playingKey, setPlayingKey] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      audio.stopVoice();
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  function clearTimer() {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }

  function play(entry: VoiceEntry) {
    if (playingKey === entry.key) {
      clearTimer();
      audio.stopVoice();
      setPlayingKey(null);
      return;
    }
    if (!voiceEnabled) {
      audio.ui("error");
      return;
    }
    clearTimer();
    setPlayingKey(entry.key);
    audio.playVoice(entry.key);
    timerRef.current = window.setTimeout(() => {
      setPlayingKey((k) => (k === entry.key ? null : k));
      timerRef.current = null;
    }, 12500);
  }

  const list = filter === "全部" ? VOICE_LIST : VOICE_LIST.filter((v) => v.speaker === filter);

  return (
    <OverlayFrame
      title="旧馆原声"
      kicker="48 句角色原声 · 原文件保留"
      subtitle="这些声音来自原《校园怪谈之旧馆回响》，没有重录。新版主线里语境仍成立的原句会随对白响起，其余收在这里，随时可听。"
      onClose={close}
      size="xlarge"
      variant="dark"
      className="voices-frame"
    >
      <div className="voice-credit-line">
        <span>原声 48 句 · 约 4 分 28 秒</span>
        <span>张明 12 · 陈老师 12 · 老周 23 · 林晚 1</span>
        {!voiceEnabled ? <strong>角色原声已在设置中关闭，仍可阅读下面的原文。</strong> : null}
      </div>
      <div className="voice-filters" role="tablist" aria-label="按角色筛选原声">
        {SPEAKERS.map((s) => (
          <button
            key={s}
            role="tab"
            aria-selected={filter === s}
            className={`voice-filter ${filter === s ? "is-on" : ""}`}
            onClick={() => {
              audio.ui("tap");
              setFilter(s);
            }}
          >
            {s}
            <small>{s === "全部" ? VOICE_LIST.length : VOICE_LIST.filter((v) => v.speaker === s).length}</small>
          </button>
        ))}
      </div>
      <div className="voice-list" role="list">
        {list.map((entry) => {
          const playing = playingKey === entry.key;
          return (
            <button
              key={entry.key}
              role="listitem"
              className={`voice-row ${playing ? "is-playing" : ""}`}
              onClick={() => play(entry)}
              aria-label={`${playing ? "停止播放" : "播放"} ${entry.speaker}：${entry.text}`}
            >
              <span className="voice-play" aria-hidden="true">
                {playing ? <IconPause size={18} /> : <IconPlay size={18} />}
              </span>
              <SpeakerSeal speaker={entry.speaker} size={34} />
              <span className="voice-row-copy">
                <span className="voice-row-text">{entry.text}</span>
                <span className="voice-row-source">
                  {entry.speaker} · {entry.source}
                  {entry.legacyOnly ? <em className="voice-legacy-tag">旧机制句 · 仅留档</em> : null}
                </span>
              </span>
              <span className="voice-row-key">{entry.key}</span>
            </button>
          );
        })}
      </div>
      <div className="voice-foot">
        原声技术来源：原工程使用 edge-tts 的四个神经音色生成并作角色化后期，原始音频未在本作中改动。
        公开再分发前请先核实服务条款与授权。原曲与授权说明见“制作与致谢”。
      </div>
    </OverlayFrame>
  );
}
