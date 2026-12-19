/**
 * 提示可操作性审计：只读地检查 24 个代表进度下的“卡住了？看一眼提示”输出。
 * 运行：node e2e/hint-audit.mjs（需已有 dist）。
 */
import { existsSync } from "node:fs";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import { preview } from "vite";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const exe = [process.env.CHROME_PATH, "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe"]
  .filter(Boolean)
  .find((p) => existsSync(p));
const server = await preview({ root, logLevel: "error", preview: { host: "127.0.0.1", port: 5194, strictPort: false } });
const browser = await chromium.launch({ executablePath: exe, headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });

const base = { intro_seen: true };
const S = (v) => ({
  screen: "game", started: true, scene: v.scene ?? "gate", phase: v.phase ?? 1,
  overlay: null, dialogue: null, conversation: null, selectedItem: null, confirm: null,
  phaseBanner: null, ending: null, notice: null, items: v.items ?? [], evidence: v.evidence ?? [],
  insights: v.insights ?? [], edges: [], flags: { ...base, ...(v.flags ?? {}) }, radioBusy: false,
});

const common = { envelope_read: true, name_rubbing: true, photo_scratch: true, clock_fixed: true };
const phase2 = { ...common, archive_drawer_open: true, basement_unlocked: true, basement_power: true, crate_opened: true, workbench_searched: true, chain_pulled: true };
const phase3 = { ...phase2, duty_unlocked: true, roof_unlocked: true, tape_played: true, zhou_truth_told: true };
const allEvidence = ["memorial","roster_gash","master_roster","shift_copy","name_rubbing","photo_scratch","report_half","door_marks","repair_slip","card_1999","duty_log","lin_tape","zhou_testimony"];
const allInsights = ["two_versions","erased_is_zhou","systemic_edit","someone_covered","cover_up","time_moved","printed_charge","lin_request","death_at_2130","unlisted_guard","known_risk","lin_link","anonymous_lin","third_presence","open_but_not_out"];

const cases = [
  ["0 新局", {}],
  ["1 读完信封", { flags: { envelope_read: true }, items: ["brass_key"], evidence: ["card_1999"] }],
  ["2 拿到铅笔和凭条", { scene: "counter", flags: { envelope_read: true }, items: ["pencil", "blank_slip"] }],
  ["3 合成了拓印包", { scene: "counter", flags: { envelope_read: true }, items: ["rubbing_kit"] }],
  ["4 已得姓名拓片、无照片", { flags: { envelope_read: true, name_rubbing: true }, evidence: ["name_rubbing"] }],
  ["5 有手电没照", { flags: { envelope_read: true, name_rubbing: true }, items: ["flashlight"], evidence: ["name_rubbing"] }],
  ["6 照了没拍", { flags: { envelope_read: true, name_rubbing: true, corridor_lit: true }, items: ["flashlight"], evidence: ["name_rubbing"] }],
  ["7 拍了没修钟", { flags: { envelope_read: true, name_rubbing: true, corridor_lit: true }, evidence: ["name_rubbing", "photo_scratch"] }],
  ["8 有摆锤", { flags: { envelope_read: true, name_rubbing: true, corridor_lit: true }, items: ["pendulum"], evidence: ["name_rubbing", "photo_scratch"] }],
  ["9 钟已修", { flags: { envelope_read: true, name_rubbing: true, corridor_lit: true, clock_fixed: true }, evidence: ["name_rubbing", "photo_scratch"] }],
  ["10 二更，未开档", { phase: 2, flags: common }],
  ["11 二更，已开档未去地室", { phase: 2, flags: { ...common, archive_drawer_open: true }, items: ["basement_key"] }],
  ["12 二更，地室已开未通电", { phase: 2, flags: { ...common, archive_drawer_open: true, basement_unlocked: true } }],
  ["13 二更，通电未拿表", { phase: 2, flags: { ...common, archive_drawer_open: true, basement_unlocked: true, basement_power: true } }],
  ["14 二更，未拉链", { phase: 2, flags: { ...common, archive_drawer_open: true, basement_unlocked: true, basement_power: true, crate_opened: true }, evidence: ["report_half"], items: ["iron_hook", "camera_strap"] }],
  ["15 二更，全部齐", { phase: 2, flags: { ...common, ...phase2 }, evidence: ["report_half", "door_marks", "repair_slip"] }],
  ["16 三更，未开值班室", { phase: 3, flags: phase2, evidence: ["report_half", "door_marks"] }],
  ["17 三更，值班室已进无日志", { phase: 3, scene: "duty", flags: { ...phase2, duty_unlocked: true } }],
  ["18 三更，有日志未上天台", { phase: 3, scene: "duty", flags: { ...phase2, duty_unlocked: true }, evidence: ["duty_log"] }],
  ["19 三更，有磁带未重卷", { phase: 3, scene: "roof", flags: { ...phase2, duty_unlocked: true, roof_unlocked: true, chest_opened: true }, items: ["tangled_tape", "pencil"], evidence: ["duty_log"] }],
  ["20 三更，磁带未播", { phase: 3, scene: "roof", flags: { ...phase2, duty_unlocked: true, roof_unlocked: true, chest_opened: true }, items: ["wound_tape"], evidence: ["duty_log"] }],
  ["21 三更，已播未问真话", { phase: 3, scene: "roof", flags: { ...phase2, duty_unlocked: true, roof_unlocked: true, chest_opened: true, tape_played: true }, evidence: ["duty_log", "lin_tape"] }],
  ["22 三更，已听真话，无顶班推论", { phase: 3, scene: "roof", flags: { ...phase2, duty_unlocked: true, roof_unlocked: true, chest_opened: true, tape_played: true, zhou_truth_told: true, zhou_saw_card: true }, evidence: ["duty_log", "lin_tape", "zhou_testimony"] }],
  ["23 三更，全部齐", { phase: 3, scene: "roof", flags: { ...phase3, zhou_saw_card: true, zhou_reassured: true, radio_online: true }, evidence: allEvidence, insights: allInsights }],
];

try {
  await page.goto(server.resolvedUrls.local[0], { waitUntil: "networkidle" });
  await page.waitForSelector(".title-screen");
  await page.locator('[data-testid="new-game"]').click();
  await page.waitForSelector(".intro-layer");
  await page.getByRole("button", { name: /跳过序页/ }).click();
  await page.waitForSelector(".game-screen");
  for (const [name, v] of cases) {
    await page.evaluate((st) => window.__game.setState(st), S(v));
    await page.evaluate(() => window.__game.getState().openOverlay("journal"));
    await page.waitForSelector(".journal-hint-toggle");
    await page.locator(".journal-hint-toggle").click();
    const text = await page.locator(".journal-hint-quote").innerText();
    if (!text.trim()) throw new Error(`${name} 提示为空`);
    console.log(`${name} → ${text}`);
    await page.evaluate(() => window.__game.getState().closeOverlay());
  }
  if (errors.length) throw new Error(`console errors: ${errors.slice(0, 4).join(" | ")}`);
  console.log("HINT AUDIT OK");
} finally {
  await browser.close();
  await server.close();
}
