import { useState } from "react";
import { audio } from "../game/audio";
import { readApiKey, writeApiKey } from "../game/onlineAi";
import { useGame } from "../game/store";
import { OverlayFrame } from "./OverlayFrame";

function ToggleRow({
  label,
  note,
  checked,
  onChange,
}: {
  label: string;
  note?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="toggle-row">
      <span className="toggle-copy">
        <strong>{label}</strong>
        {note ? <small>{note}</small> : null}
      </span>
      <input
        type="checkbox"
        className="toggle-input"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span className="toggle-track" aria-hidden="true">
        <span className="toggle-thumb" />
      </span>
    </label>
  );
}

function VolumeRow({
  label,
  value,
  disabled,
  onChange,
}: {
  label: string;
  value: number;
  disabled?: boolean;
  onChange: (value: number) => void;
}) {
  return (
    <label className={`volume-row ${disabled ? "is-disabled" : ""}`}>
      <span>{label}</span>
      <input
        type="range"
        min="0"
        max="100"
        step="5"
        value={Math.round(value * 100)}
        disabled={disabled}
        onChange={(e) => onChange(Number(e.target.value) / 100)}
        aria-label={`${label}音量`}
      />
      <output>{Math.round(value * 100)}</output>
    </label>
  );
}

export function SettingsPanel() {
  const settings = useGame((s) => s.settings);
  const close = useGame((s) => s.closeOverlay);
  const setSettings = useGame((s) => s.setSettings);
  const openConfirm = useGame((s) => s.openConfirm);
  const openOverlay = useGame((s) => s.openOverlay);
  const [apiKey, setApiKey] = useState(readApiKey);

  function askReturn() {
    openConfirm({
      title: "回到标题页？",
      body: "现在的手记已经自动保存。回到标题以后，可以从“继续手记”接着走；还没落笔的会更次也会留着。",
      confirmLabel: "回到标题",
      cancelLabel: "留在这里",
      onConfirm: () => useGame.getState().returnToTitle(),
    });
  }

  return (
    <OverlayFrame
      title="设置"
      kicker="声音 · 纸页 · 电台"
      subtitle="所有改变立即生效；手记自动保存在这个浏览器里。"
      onClose={close}
      size="large"
    >
      <div className="settings-grid">
        <section className="settings-section">
          <h3>声音</h3>
          <ToggleRow label="背景音乐" note="馆内《扭曲的梦境》；开始与结局《Hi》——低音量循环" checked={settings.music} onChange={(v) => setSettings({ music: v })} />
          <VolumeRow label="音乐音量" value={settings.musicVolume} disabled={!settings.music} onChange={(v) => setSettings({ musicVolume: v })} />
          <ToggleRow label="环境与音效" note="雨、钟、翻纸、获得证物与 E5 的声音" checked={settings.sfx} onChange={(v) => setSettings({ sfx: v })} />
          <VolumeRow label="音效音量" value={settings.sfxVolume} disabled={!settings.sfx} onChange={(v) => setSettings({ sfxVolume: v })} />
          <ToggleRow label="角色原声" note="旧作保留的 48 句配音；无原声的句子只有字幕" checked={settings.voice} onChange={(v) => setSettings({ voice: v })} />
          <VolumeRow label="原声音量" value={settings.voiceVolume} disabled={!settings.voice} onChange={(v) => setSettings({ voiceVolume: v })} />
        </section>

        <section className="settings-section">
          <h3>阅读与动效</h3>
          <ToggleRow label="减弱动效" note="关闭雨丝、雾、闪烁与镜头晃动；系统偏好也会被尊重" checked={settings.reducedMotion} onChange={(v) => setSettings({ reducedMotion: v })} />
          <ToggleRow label="大字号" note="对白、卡片描述与正文提升一级" checked={settings.largeText} onChange={(v) => setSettings({ largeText: v })} />
          <ToggleRow label="默认打开观照" note="场景中显示可调查热点与可触碰名单" checked={settings.hotspotGuide} onChange={(v) => setSettings({ hotspotGuide: v })} />
          <div className="settings-note">
            <strong>操作</strong>
            <p>Tab 逐项移动，Enter / 空格 激活；对话中空格 / 回车翻下一句；Esc 关闭当前纸页。</p>
            <p>点击物品可以拿在手上：再点场景是“使用”，再点另一件物品是“组合”。</p>
          </div>
        </section>

        <section className="settings-section settings-ai">
          <h3>回响电台 · 在线增强（可选）</h3>
          <p className="settings-ai-intro">
            默认的“本地共读”不需要网络。你也可以接入一个 OpenAI 兼容的对话接口，让守夜人用更自然的话
            回答已解锁的线索；它不会改变结局条件、不会获得未解锁的事实。
          </p>
          <ToggleRow
            label="启用在线增强"
            note="请求从你的浏览器直接发往下面填写的地址；失败时自动退回本地共读"
            checked={settings.onlineAi}
            onChange={(v) => setSettings({ onlineAi: v })}
          />
          <div className={`ai-fields ${settings.onlineAi ? "" : "is-dim"}`}>
            <label>
              <span>接口 Base URL</span>
              <input
                type="url"
                value={settings.aiBaseUrl}
                onChange={(e) => setSettings({ aiBaseUrl: e.target.value })}
                placeholder="https://api.openai.com/v1"
                spellCheck={false}
                autoComplete="off"
              />
            </label>
            <label>
              <span>模型</span>
              <input
                type="text"
                value={settings.aiModel}
                onChange={(e) => setSettings({ aiModel: e.target.value })}
                placeholder="例如 gpt-4o-mini"
                spellCheck={false}
                autoComplete="off"
              />
            </label>
            <label>
              <span>API Key</span>
              <input
                type="password"
                value={apiKey}
                onChange={(e) => {
                  setApiKey(e.target.value);
                  writeApiKey(e.target.value);
                }}
                placeholder="只保存在本标签页的 sessionStorage"
                autoComplete="off"
                spellCheck={false}
              />
            </label>
            <div className="ai-key-state">
              {apiKey.trim() ? "Key 已存入本标签页；不会写进手记存档。" : "还没有填 Key——仍可只用本地共读。"}
              <button
                className="text-btn"
                onClick={() => {
                  writeApiKey("");
                  setApiKey("");
                }}
              >
                清除 Key
              </button>
            </div>
          </div>
          <p className="settings-ai-foot">
            若浏览器提示跨域（CORS）或接口不通，请改用本地共读或换成允许浏览器请求的兼容地址。
          </p>
        </section>
      </div>
      <div className="settings-bottom">
        <p>手记在每个动作之后自动保存。想重新开始，请回到标题页；想回到落笔前，可随时用结局页的“回到 02:00 之前”。</p>
        <div className="overlay-action-row">
          <button
            className="btn btn-ghost"
            onClick={() => {
              audio.ui("page");
              openOverlay("help");
            }}
          >
            玩法说明
          </button>
          <button
            className="btn btn-ghost"
            onClick={() => {
              audio.ui("page");
              askReturn();
            }}
          >
            回到标题
          </button>
          <button className="btn btn-primary" onClick={close}>收好设置</button>
        </div>
      </div>
    </OverlayFrame>
  );
}
