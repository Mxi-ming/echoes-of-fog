/**
 * 证据板拖拽验收：真实鼠标拖动、焦点高亮、点击选卡不误触、位置保存/复位，
 * 以及 390×844 手机竖屏的“卡片主体滑动平移 / 图钉拖动卡片”。
 * 运行：npm run e2e:board
 */
import assert from "node:assert/strict";
import { existsSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import { createServer } from "vite";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const shots = join(root, "test-results", "board-drag");
mkdirSync(shots, { recursive: true });
const exe = [process.env.CHROME_PATH, "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe"]
  .filter(Boolean)
  .find((p) => existsSync(p));
if (!exe) throw new Error("找不到 Chrome/Edge");

const EVIDENCE = ["memorial","roster_gash","master_roster","shift_copy","name_rubbing","photo_scratch","report_half","door_marks","repair_slip","card_1999","duty_log","lin_tape","zhou_testimony"];
const INSIGHTS = ["two_versions","erased_is_zhou","systemic_edit","someone_covered","cover_up","time_moved","printed_charge","lin_request","death_at_2130","unlisted_guard","known_risk","lin_link","anonymous_lin","third_presence","open_but_not_out"];
const EDGE_ROWS = [
  ["roster_gash", "memorial", "矛盾"],
  ["roster_gash", "name_rubbing", "指向"],
  ["roster_gash", "master_roster", "同源"],
  ["roster_gash", "shift_copy", "矛盾"],
  ["report_half", "master_roster", "同源"],
  ["duty_log", "memorial", "矛盾"],
  ["duty_log", "roster_gash", "矛盾"],
  ["lin_tape", "roster_gash", "指向"],
  ["duty_log", "zhou_testimony", "印证"],
  ["photo_scratch", "shift_copy", "指向"],
  ["report_half", "door_marks", "矛盾"],
  ["card_1999", "lin_tape", "同源"],
  ["repair_slip", "card_1999", "同源"],
  ["photo_scratch", "door_marks", "指向"],
  ["door_marks", "zhou_testimony", "印证"],
];
const EDGES = EDGE_ROWS.map(([a, b, relation], i) => ({ a, b, relation, insight: INSIGHTS[i] }));
const FLAGS = { intro_seen: true, envelope_read: true, clock_fixed: true, archive_drawer_open: true, basement_unlocked: true, basement_power: true, duty_unlocked: true, roof_unlocked: true, chest_opened: true, tape_played: true, radio_online: true, zhou_reassured: true, zhou_truth_told: true, chen_softened: true };
const CORE = { screen: "game", started: true, scene: "roof", phase: 3, overlay: null, notice: null, dialogue: null, conversation: null, selectedItem: null, confirm: null, phaseBanner: null, ending: null, checkpoint: null, evidence: EVIDENCE, insights: INSIGHTS, edges: EDGES, flags: FLAGS, meta: { seenEndings: [] } };
const KEY = "echoes-of-fog.evidence-layout.v1";
const DEFAULT_ROSTER = { x: 298, y: 328 };
const TARGET_ROSTER = { x: 298, y: 170 };

const server = await createServer({ root, logLevel: "error", server: { host: "127.0.0.1", port: 5198, strictPort: false } });
await server.listen();
const browser = await chromium.launch({ executablePath: exe, headless: true });
const errors = [];
let checks = 0;

function check(cond, message) {
  assert.ok(cond, message);
  checks += 1;
}

async function boot(page) {
  await page.goto(server.resolvedUrls.local[0], { waitUntil: "networkidle" });
  await page.waitForSelector(".title-screen");
  await page.locator('[data-testid="new-game"]').click();
  await page.waitForSelector(".intro-layer");
  await page.getByRole("button", { name: /跳过序页/ }).click();
  await page.waitForSelector(".game-screen");
  await page.evaluate((core) => {
    window.__game.setState(core);
    window.__game.getState().openOverlay("evidence");
  }, CORE);
  await page.waitForSelector(".evidence-frame");
  await page.waitForTimeout(450);
}

async function overlapReport(page) {
  return page.evaluate(() => {
    const box = (el) => { const r = el.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; };
    const cards = [...document.querySelectorAll(".evidence-card")].map((el) => ({ name: el.querySelector("strong")?.textContent, ...box(el) }));
    const labels = [...document.querySelectorAll(".thread-label-group")].map((el) => ({ insight: el.getAttribute("data-label-for"), ...box(el) }));
    const cardOverlap = [];
    for (const l of labels) for (const c of cards) {
      if (l.x < c.x + c.w && l.x + l.w > c.x && l.y < c.y + c.h && l.y + l.h > c.y) cardOverlap.push([l.insight, c.name]);
    }
    const labelOverlap = [];
    for (let i = 0; i < labels.length; i += 1) for (let j = i + 1; j < labels.length; j += 1) {
      const a = labels[i], b = labels[j];
      if (a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y) labelOverlap.push([a.insight, b.insight]);
    }
    return { cardOverlap, labelOverlap, cards: cards.length, labels: labels.length };
  });
}

try {
  // ── 桌面：默认可读 → 鼠标拖动 → 高亮 → 选卡/复位 → 持久化 ──
  const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await desktop.newPage();
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  page.on("pageerror", (e) => errors.push(e.message));
  await boot(page);
  const report0 = await overlapReport(page);
  check(report0.cards === 13 && report0.labels === 15, "13 张卡与 15 个关系标签应全部显示");
  assert.deepEqual(report0.cardOverlap, [], "默认排布下标签不应压在卡片上");
  assert.deepEqual(report0.labelOverlap, [], "默认排布下关系标签不应互相压住");
  checks += 2;
  await page.screenshot({ path: join(shots, "01-default.png") });

  const card = page.locator(".evidence-card").filter({ hasText: "被刮空的值班表" });
  const initial = await card.boundingBox();
  const initialPath = await page.locator('.thread-group[data-thread="base"][data-insight="lin_request"] .thread-path').getAttribute("d");
  const initialLabel = await page.locator('.thread-label-group[data-label-for="lin_request"]').boundingBox();
  const board = await page.locator(".evidence-board").boundingBox();
  check(board && initial, "应能测量证据板与参考卡片");
  const scaleX = board.width / 1140;
  const scaleY = board.height / 660;
  const start = { x: board.x + (298 + 102) * scaleX, y: board.y + (328 + 67) * scaleY };
  const target = { x: board.x + (TARGET_ROSTER.x + 102) * scaleX, y: board.y + (TARGET_ROSTER.y + 67) * scaleY };
  await page.mouse.move(start.x, start.y);
  await page.mouse.down();
  await page.mouse.move(start.x - 12, start.y - 14, { steps: 3 });
  await page.mouse.move(target.x, target.y, { steps: 12 });
  await page.waitForTimeout(120);
  check((await page.locator(".evidence-card.is-dragging").count()) === 1, "按住拖动时应只有一张卡处于拖拽态");
  await page.screenshot({ path: join(shots, "02-dragging.png") });
  await page.mouse.up();
  await page.waitForTimeout(300);
  // 把鼠标移到画布外：否则 :hover 的 translateY(-2px) 会让前后定位差 2 像素。
  await page.mouse.move(20, 20);
  await page.waitForTimeout(120);
  const after = await card.boundingBox();
  check(after && initial && initial.y - after.y > 80, "卡片应真的被拖到了上方空格");
  check((await page.locator(".evidence-card.is-picked").count()) === 0, "拖动结束不能误触为选中卡片");
  const saved1 = await page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? "null"), KEY);
  check(saved1 && Math.abs(saved1.roster_gash.x - TARGET_ROSTER.x) <= 1 && Math.abs(saved1.roster_gash.y - TARGET_ROSTER.y) <= 1, "拖完位置应写入本机存储");
  check(await page.locator(".evidence-reset-btn").isEnabled(), "拖动后“复位排布”应启用");
  const movedPath = await page.locator('.thread-group[data-thread="base"][data-insight="lin_request"] .thread-path').getAttribute("d");
  const movedLabel = await page.locator('.thread-label-group[data-label-for="lin_request"]').boundingBox();
  check(movedPath !== initialPath, "移动卡片后连线路径应实时重算");
  check(movedLabel && initialLabel && (Math.abs(movedLabel.x - initialLabel.x) > 1 || Math.abs(movedLabel.y - initialLabel.y) > 1), "有关联的标签应跟随路径移动");
  await page.screenshot({ path: join(shots, "03-dragged.png") });

  // 悬停一张卡：只点亮它相关的线，并在卡片上层显示；其余变暗。
  await page.locator(".evidence-card").filter({ hasText: "值班日志" }).hover();
  await page.waitForTimeout(200);
  check((await page.locator(".evidence-threads-focus .thread-group").count()) === 3, "悬停值班日志应高亮它的 3 条关系");
  check((await page.locator(".thread-group.is-dim").count()) === 12, "其余 12 条关系应在悬停时变暗");
  await page.screenshot({ path: join(shots, "04-hover-focus.png") });
  await page.mouse.move(20, 20);
  await page.waitForTimeout(160);
  check((await page.locator(".evidence-threads-focus").count()) === 0, "鼠标移开后高亮层应消失");

  // 拖后点击仍可正常选卡、再点取消。
  await page.locator(".evidence-card").filter({ hasText: "纪念墙剪报" }).click();
  await page.waitForTimeout(100);
  check((await page.locator(".evidence-card.is-picked").count()) === 1, "拖动后仍能点击选卡");
  await page.locator(".evidence-card").filter({ hasText: "纪念墙剪报" }).click();
  await page.waitForTimeout(100);
  check((await page.locator(".evidence-card.is-picked").count()) === 0, "再点同一张应取消选择");

  // 关掉重开仍在；复位回默认。
  await page.locator(".overlay-close").click();
  await page.waitForTimeout(120);
  await page.locator(".desktop-tools .tool-btn").filter({ hasText: "证据" }).click();
  await page.waitForSelector(".evidence-frame");
  await page.waitForTimeout(300);
  const reopened = await page.locator(".evidence-card").filter({ hasText: "被刮空的值班表" }).boundingBox();
  check(reopened && after && Math.abs(reopened.x - after.x) < 2 && Math.abs(reopened.y - after.y) < 2, "关掉面板再打开，拖好的卡片仍在原处");
  await page.locator(".evidence-reset-btn").click();
  await page.waitForTimeout(250);
  const reset = await page.locator(".evidence-card").filter({ hasText: "被刮空的值班表" }).boundingBox();
  check(reset && initial && Math.abs(reset.x - initial.x) < 2 && Math.abs(reset.y - initial.y) < 2, "复位排布应回到默认位置");
  check(await page.locator(".evidence-reset-btn").isDisabled(), "复位后按钮应禁用");
  const saved2 = await page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? "null"), KEY);
  check(saved2 && saved2.roster_gash.x === DEFAULT_ROSTER.x && saved2.roster_gash.y === DEFAULT_ROSTER.y, "复位后的位置应写回本机存储");
  await desktop.close();

  // ── 手机 390×844：卡片主体滑动是平移画布，图钉拖动才是挪卡 ──
  const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const m = await mobile.newPage();
  m.on("console", (msg) => { if (msg.type() === "error") errors.push(msg.text()); });
  m.on("pageerror", (e) => errors.push(e.message));
  await m.goto(server.resolvedUrls.local[0], { waitUntil: "networkidle" });
  await m.waitForSelector(".title-screen");
  await m.locator('[data-testid="new-game"]').click();
  await m.waitForSelector(".intro-layer");
  await m.getByRole("button", { name: /跳过序页/ }).click();
  await m.waitForSelector(".game-screen");
  await m.evaluate((core) => window.__game.setState(core), CORE);
  await m.locator(".mobile-nav button").filter({ hasText: "证据" }).click();
  await m.waitForSelector(".evidence-frame");
  await m.locator(".evidence-mode-switch button").filter({ hasText: "画布" }).click();
  await m.waitForSelector(".evidence-board");
  await m.waitForTimeout(350);
  const cdp = await mobile.newCDPSession(m);
  async function touchSwipe(from, to, steps = 8) {
    await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: from.x, y: from.y, id: 1, radiusX: 3, radiusY: 3, force: 1 }] });
    for (let i = 1; i <= steps; i += 1) {
      const t = i / steps;
      await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t, id: 1, radiusX: 3, radiusY: 3, force: 1 }] });
      await m.waitForTimeout(20);
    }
    await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await m.waitForTimeout(400);
  }
  const scroller = await m.locator(".evidence-board-scroll").evaluate((el) => ({ left: el.scrollLeft, top: el.scrollTop, w: el.clientWidth, sw: el.scrollWidth }));
  check(scroller.sw > scroller.w + 100, "手机画布应可横向平移");
  // 手指按在卡片主体上向左划：应滚动证据板，而不是把卡片拖走。
  const bodyCard = m.locator(".evidence-card").filter({ hasText: "排班副本" });
  const bodyBox = await bodyCard.boundingBox();
  const bodyPosBefore = await bodyCard.evaluate((el) => ({ left: el.style.left, top: el.style.top }));
  await touchSwipe({ x: bodyBox.x + bodyBox.width * 0.45, y: bodyBox.y + bodyBox.height * 0.72 }, { x: bodyBox.x + bodyBox.width * 0.45 - 140, y: bodyBox.y + bodyBox.height * 0.72 }, 10);
  const scrollAfter = await m.locator(".evidence-board-scroll").evaluate((el) => el.scrollLeft);
  check(scrollAfter > 30, `在卡片主体上滑动应平移画布（scrollLeft=${scrollAfter}）`);
  const bodyPosAfter = await bodyCard.evaluate((el) => ({ left: el.style.left, top: el.style.top }));
  check(bodyPosAfter.left === bodyPosBefore.left && bodyPosAfter.top === bodyPosBefore.top, "平移画布时不应挪动卡片");
  await m.screenshot({ path: join(shots, "05-mobile-after-pan.png") });

  // 滚回左侧，再按图钉拖动同一张卡：这次应改变卡片位置、不应平移画布。
  await m.locator(".evidence-board-scroll").evaluate((el) => { el.scrollLeft = 0; });
  await m.waitForTimeout(250);
  const pinCard = m.locator(".evidence-card").filter({ hasText: "排班副本" });
  const pin = pinCard.locator(".evidence-pin");
  const pinBox = await pin.boundingBox();
  const cardBefore = await pinCard.boundingBox();
  const scrollBeforePin = await m.locator(".evidence-board-scroll").evaluate((el) => el.scrollLeft);
  await touchSwipe({ x: pinBox.x + pinBox.width / 2, y: pinBox.y + pinBox.height / 2 }, { x: pinBox.x + pinBox.width / 2 + 60, y: pinBox.y + pinBox.height / 2 + 90 }, 10);
  const cardAfterPin = await pinCard.boundingBox();
  const scrollAfterPin = await m.locator(".evidence-board-scroll").evaluate((el) => el.scrollLeft);
  check(Math.abs(cardAfterPin.x - cardBefore.x) > 30 || Math.abs(cardAfterPin.y - cardBefore.y) > 30, "手机按住图钉拖动应能挪动卡片");
  check(Math.abs(scrollAfterPin - scrollBeforePin) < 3, "按图钉拖卡时不应同时平移画布");
  await m.screenshot({ path: join(shots, "06-mobile-after-pin-drag.png") });
  await mobile.close();

  assert.deepEqual(errors, [], `控制台错误：${errors.slice(0, 5).join(" | ")}`);
  console.log(`\nBOARD DRAG PASS — ${checks} assertions, 0 console errors`);
} catch (error) {
  console.error("BOARD DRAG FAILED", error);
  console.error("console errors:", errors.slice(-20));
  process.exitCode = 1;
} finally {
  await browser.close();
  await server.close();
}
