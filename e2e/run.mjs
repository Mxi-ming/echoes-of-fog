import assert from "node:assert/strict";
import { existsSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import { createServer } from "vite";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");
const shots = join(root, "test-results", "e2e");
mkdirSync(shots, { recursive: true });

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
].filter(Boolean);
const executablePath = CHROME_CANDIDATES.find((p) => existsSync(p));
if (!executablePath) throw new Error("找不到可用的 Chrome/Edge；请设置 CHROME_PATH");

const EVIDENCE = [
  "memorial", "roster_gash", "master_roster", "shift_copy", "name_rubbing",
  "photo_scratch", "report_half", "door_marks", "repair_slip", "card_1999",
  "duty_log", "lin_tape", "zhou_testimony",
];
const INSIGHTS = [
  "two_versions", "erased_is_zhou", "systemic_edit", "someone_covered", "cover_up",
  "time_moved", "printed_charge", "lin_request", "death_at_2130", "unlisted_guard",
  "known_risk", "lin_link", "anonymous_lin", "third_presence", "open_but_not_out",
];
const RICH_FLAGS = {
  intro_seen: true, envelope_read: true, notice_read: true, catalog_read: true,
  lost_box_opened: true, took_pencil: true, took_slip: true, roster_seen: true,
  name_rubbing_done: true, clock_fixed: true, met_zhang: true, zhang_bag_searched: true,
  took_flashlight: true, corridor_lit: true, photo_taken: true, archive_drawer_open: true,
  took_pendulum: true, basement_unlocked: true, basement_power: true, crate_opened: true,
  workbench_searched: true, chain_pulled: true, duty_log_found: true, duty_unlocked: true,
  roof_unlocked: true, chest_opened: true, tape_played: true, zhou_truth_told: true,
  zhou_saw_card: true, zhou_reassured: true, radio_online: true, floor3_found: true,
  chen_softened: true,
};

function richCore(overrides = {}) {
  return {
    screen: "game",
    started: true,
    scene: "lobby",
    phase: 3,
    overlay: null,
    dialogue: null,
    conversation: null,
    selectedItem: null,
    confirm: null,
    phaseBanner: null,
    ending: null,
    checkpoint: null,
    notice: null,
    items: ["brass_key", "pencil", "flashlight", "camera_ready", "radio", "long_hook", "fuse_kit"],
    evidence: EVIDENCE,
    insights: INSIGHTS,
    edges: [
      { a: "roster_gash", b: "memorial", relation: "矛盾", insight: "two_versions" },
      { a: "duty_log", b: "zhou_testimony", relation: "印证", insight: "death_at_2130" },
      { a: "roster_gash", b: "name_rubbing", relation: "指向", insight: "erased_is_zhou" },
    ],
    flags: RICH_FLAGS,
    meta: { seenEndings: [] },
    radioHistory: [],
    ...overrides,
  };
}

async function settleDialogue(page) {
  for (let i = 0; i < 60; i += 1) {
    if ((await page.locator(".dialogue-paper").count()) === 0) return;
    await page.locator(".dialogue-next").click();
    await page.waitForTimeout(35);
  }
  throw new Error("dialogue did not finish in 60 clicks");
}

async function dismissNotice(page) {
  const close = page.locator(".notice-close");
  if ((await close.count()) > 0) {
    await close.first().click().catch(() => undefined);
    await page.waitForTimeout(50);
  }
}

async function tapHotspot(page, label) {
  const loc = page.locator(".hotspot-label").filter({ hasText: label }).first();
  await loc.waitFor({ state: "visible", timeout: 8000 });
  await loc.click();
  await page.waitForTimeout(100);
  await settleDialogue(page);
  await page.waitForTimeout(70);
}

async function chooseTopic(page, label) {
  await page.locator(".conversation-panel .topic-btn").filter({ hasText: label }).click();
  await page.waitForTimeout(100);
  await settleDialogue(page);
  await page.waitForTimeout(70);
}

const results = [];
async function step(name, fn) {
  try {
    await fn();
    results.push({ name, ok: true });
    console.log(`PASS  ${name}`);
  } catch (error) {
    results.push({ name, ok: false, error: error instanceof Error ? error.message : String(error) });
    console.log(`FAIL  ${name}\n      ${error instanceof Error ? error.message : String(error)}`);
    throw error;
  }
}

const server = await createServer({
  root,
  logLevel: "error",
  server: { host: "127.0.0.1", port: 5190, strictPort: false },
});
await server.listen();
const baseUrl = server.resolvedUrls?.local?.[0] ?? "http://127.0.0.1:5190/";
console.log("e2e server:", baseUrl);

const browser = await chromium.launch({ executablePath, headless: true });
const errors = [];

try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  page.on("pageerror", (err) => errors.push(`pageerror: ${err.message}`));

  await step("标题页与开始调查", async () => {
    await page.goto(baseUrl, { waitUntil: "networkidle" });
    await page.waitForSelector(".title-screen");
    assert.match(await page.locator("h1").innerText(), /雾屿回声/);
    await page.screenshot({ path: join(shots, "01-title.png") });
    await page.locator('[data-testid="new-game"]').click();
    await page.waitForSelector(".intro-layer");
    await page.waitForTimeout(350);
    await page.screenshot({ path: join(shots, "02-intro.png") });
    await page.getByRole("button", { name: /跳过序页/ }).click();
    await page.waitForSelector(".game-screen");
    await page.waitForTimeout(500);
    assert.equal(await page.locator(".hotspot-label").count(), 4);
    await page.screenshot({ path: join(shots, "03-gate.png") });
  });

  await step("雨门：信封、剪报、侧门", async () => {
    await tapHotspot(page, "没邮戳的信封");
    assert.deepEqual(
      await page.evaluate(() => {
        const s = window.__game.getState();
        return { ev: s.evidence, items: s.items, flag: s.flags.envelope_read };
      }),
      { ev: ["card_1999"], items: ["brass_key"], flag: true },
    );
    await dismissNotice(page);
    await tapHotspot(page, "公告栏上的剪报");
    await dismissNotice(page);
    await tapHotspot(page, "侧门");
    assert.equal(await page.evaluate(() => window.__game.getState().scene), "lobby");
    await page.waitForTimeout(350);
    await page.screenshot({ path: join(shots, "04-lobby.png") });
  });

  await step("大厅调查与借阅台", async () => {
    for (const label of ["失物招领盒", "目录柜", "停摆的旧钟"]) {
      await tapHotspot(page, label);
      await dismissNotice(page);
    }
    const catalog = await page.evaluate(() => window.__game.getState().flags.catalog_read);
    assert.equal(catalog, true);
    await tapHotspot(page, "借阅台");
    await page.waitForTimeout(400);
    await page.screenshot({ path: join(shots, "05-counter.png") });
    assert.equal(await page.evaluate(() => window.__game.getState().scene), "counter");
    for (const label of ["1999 年值班表", "半截铅笔", "空白借阅凭条"]) {
      await tapHotspot(page, label);
      await dismissNotice(page);
    }
    await page.locator(".item-chip").filter({ hasText: "半截铅笔" }).click();
    await page.locator(".item-chip").filter({ hasText: "空白借阅凭条" }).click();
    await page.waitForTimeout(200);
    assert.ok((await page.evaluate(() => window.__game.getState().items)).includes("rubbing_kit"));
    await dismissNotice(page);
    await page.locator(".item-chip").filter({ hasText: "姓名拓印包" }).click();
    await tapHotspot(page, "1999 年值班表");
    await dismissNotice(page);
    assert.ok((await page.evaluate(() => window.__game.getState().evidence)).includes("name_rubbing"));
    await page.waitForTimeout(220);
    await page.screenshot({ path: join(shots, "06-rubbing.png") });
  });

  await step("陈老师话题与证据板连线", async () => {
    await tapHotspot(page, "陈老师");
    await page.waitForSelector(".conversation-panel");
    assert.equal(await page.evaluate(() => window.__game.getState().conversation), "chen_counter");
    await chooseTopic(page, "把姓名拓片放到桌上");
    assert.equal(await page.evaluate(() => window.__game.getState().flags.chen_softened), true);
    await page.locator(".conversation-panel .btn").filter({ hasText: "先不打扰" }).click();
    await dismissNotice(page);

    await page.locator(".desktop-tools .tool-btn").filter({ hasText: "证据" }).click();
    await page.waitForSelector(".evidence-frame", { timeout: 15000 });
    await page.waitForTimeout(500);
    await page.locator(".evidence-card").filter({ hasText: "被刮空的值班表" }).click();
    await page.locator(".evidence-card").filter({ hasText: "纪念墙剪报" }).click();
    await page.locator(".relation-btn").filter({ hasText: "矛盾" }).click();
    await page.waitForTimeout(400);
    assert.ok((await page.evaluate(() => window.__game.getState().insights)).includes("two_versions"));
    await page.screenshot({ path: join(shots, "07-evidence-board.png") });
    await page.locator(".overlay-close").click();
    await page.waitForTimeout(200);
  });

  await step("自动存档：刷新后继续手记", async () => {
    await page.reload({ waitUntil: "networkidle" });
    await page.waitForSelector(".title-screen");
    const cont = page.locator('[data-testid="continue-game"]');
    await cont.waitFor({ state: "visible" });
    await cont.click();
    await page.waitForSelector(".game-screen");
    assert.equal(await page.evaluate(() => window.__game.getState().scene), "counter");
    assert.ok((await page.evaluate(() => window.__game.getState().evidence)).includes("name_rubbing"));
    assert.equal(await page.evaluate(() => window.__game.getState().insights.includes("two_versions")), true);
  });

  await step("旧钟近景：二更、三更与档案室卷号锁 117", async () => {
    await page.evaluate(() => {
      window.__game.setState({
        screen: "game",
        started: true,
        scene: "lobby",
        phase: 1,
        overlay: null,
        notice: null,
        dialogue: null,
        conversation: null,
        selectedItem: null,
        confirm: null,
        phaseBanner: null,
        ending: null,
        flags: { intro_seen: true, envelope_read: true, clock_fixed: true },
        evidence: ["name_rubbing", "photo_scratch"],
      });
    });
    await page.waitForTimeout(220);
    await page.locator(".hotspot-label").filter({ hasText: "停摆的旧钟" }).click();
    await page.waitForSelector(".clock-layout");
    await page.waitForTimeout(220);
    await page.locator(".clock-layout .btn-primary").filter({ hasText: "把钟拨到 00:00" }).click();
    await page.waitForSelector(".phase-banner");
    assert.equal(await page.evaluate(() => window.__game.getState().phase), 2);
    await page.locator(".phase-next").click();
    await page.waitForTimeout(180);

    await page.evaluate(() => {
      window.__game.setState({
        scene: "lobby",
        phase: 2,
        overlay: null,
        notice: null,
        dialogue: null,
        conversation: null,
        selectedItem: null,
        confirm: null,
        phaseBanner: null,
        flags: { intro_seen: true, envelope_read: true, clock_fixed: true },
      });
    });
    await page.waitForTimeout(200);
    await page.locator(".hotspot-label").filter({ hasText: "停摆的旧钟" }).click();
    await page.waitForSelector(".clock-layout");
    await page.locator(".clock-layout .btn-primary").filter({ hasText: "把钟拨到 02:00" }).click();
    await page.waitForSelector(".confirm-card");
    await page.locator(".confirm-card .btn-primary").click();
    await page.waitForSelector(".phase-banner");
    assert.equal(await page.evaluate(() => window.__game.getState().phase), 3);
    await page.locator(".phase-next").click();
    await page.waitForTimeout(160);

    await page.evaluate(() => {
      window.__game.setState({
        scene: "archive",
        phase: 1,
        overlay: null,
        notice: null,
        dialogue: null,
        conversation: null,
        selectedItem: null,
        confirm: null,
        phaseBanner: null,
        items: [],
        evidence: [],
        flags: { intro_seen: true, envelope_read: true, catalog_read: true },
      });
    });
    await page.waitForTimeout(200);
    await page.locator(".hotspot-label").filter({ hasText: "1999 年抽屉的卷号锁" }).click();
    await page.waitForSelector(".lock-wheels");
    await page.waitForTimeout(150);
    await page.getByRole("button", { name: "第 1 位加一" }).click();
    await page.getByRole("button", { name: "第 2 位加一" }).click();
    for (let i = 0; i < 7; i += 1) await page.getByRole("button", { name: "第 3 位加一" }).click();
    assert.deepEqual(await page.locator(".wheel-digit").allTextContents(), ["1", "1", "7"]);
    await page.getByRole("button", { name: "把锁拨开" }).click();
    await page.waitForSelector(".dialogue-paper");
    await settleDialogue(page);
    const unlocked = await page.evaluate(() => {
      const s = window.__game.getState();
      return { flag: s.flags.archive_drawer_open, evidence: s.evidence, items: s.items, conversation: s.conversation };
    });
    assert.equal(unlocked.flag, true);
    assert.ok(unlocked.evidence.includes("shift_copy"));
    assert.ok(unlocked.items.includes("basement_key"));
    assert.equal(unlocked.conversation, "chen_archive");
    await page.locator(".conversation-panel .btn").filter({ hasText: "先不打扰" }).click();
    await dismissNotice(page);
  });

  await step("手记最后一页与 E4 结局、回到 02:00 之前", async () => {
    await page.evaluate((core) => window.__game.setState(core), richCore());
    await page.waitForTimeout(300);
    await page.locator(".desktop-tools .tool-btn").filter({ hasText: "手记" }).click();
    await page.waitForSelector(".journal-frame");
    await page.waitForTimeout(250);
    await page.locator(".journal-final-btn").click();
    await page.waitForSelector(".final-frame");
    await page.waitForTimeout(300);
    assert.equal(await page.locator(".final-card").count(), 4);
    await page.screenshot({ path: join(shots, "08-final-page.png") });
    await page.locator(".final-card.final-echo .final-choose").click();
    await page.waitForSelector('.ending-screen[data-ending="E4"]');
    await page.waitForTimeout(450);
    assert.equal(await page.locator(".ending-rewind").count(), 0);
    await page.screenshot({ path: join(shots, "09-ending-echo-start.png") });
    for (let i = 0; i < 12 && (await page.locator(".ending-next").count()) > 0; i += 1) {
      await page.locator(".ending-next").click();
      await page.waitForTimeout(80);
    }
    await page.waitForSelector(".ending-rewind");
    await page.waitForTimeout(250);
    await page.screenshot({ path: join(shots, "10-ending-echo-end.png") });
    await page.locator(".ending-rewind").click();
    await page.waitForSelector(".game-screen");
    assert.equal(await page.evaluate(() => window.__game.getState().ending), null);
    assert.ok((await page.evaluate(() => window.__game.getState().evidence)).includes("lin_tape"));
    assert.equal(await page.evaluate(() => window.__game.getState().flags.zhou_reassured), true);
  });

  await step("回响电台：本地问答与设置入口", async () => {
    await page.locator(".desktop-tools .tool-btn").filter({ hasText: "电台" }).click();
    await page.waitForSelector(".radio-frame");
    assert.equal(await page.locator(".radio-offline").count(), 0);
    await page.locator(".radio-quick-btn").filter({ hasText: "现在该做什么" }).click();
    await page.waitForFunction(() => window.__game.getState().radioHistory.length >= 2);
    const firstReply = await page.evaluate(() => window.__game.getState().radioHistory.at(-1)?.text ?? "");
    assert.ok(firstReply.length > 6);
    await page.locator("#radio-input").fill("林晚是谁？");
    await page.locator(".radio-input-row button[type=submit]").click();
    await page.waitForFunction(() => window.__game.getState().radioHistory.length >= 4);
    const secondReply = await page.evaluate(() => window.__game.getState().radioHistory.at(-1)?.text ?? "");
    assert.match(secondReply, /林晚/);
    await page.screenshot({ path: join(shots, "11-radio.png") });
    await page.locator(".overlay-close").click();
  });

  await step("平面图、设置、旧馆原声与图鉴入口", async () => {
    await page.locator(".desktop-tools .tool-btn").filter({ hasText: "地图" }).click();
    await page.waitForSelector(".floor-map");
    await page.locator(".map-room").filter({ hasText: "档案室" }).click();
    await page.waitForTimeout(250);
    assert.equal(await page.evaluate(() => window.__game.getState().scene), "archive");
    assert.equal(await page.locator(".overlay-backdrop").count(), 0);
    await page.locator(".desktop-tools .tool-btn").filter({ hasText: "设置" }).click();
    await page.waitForSelector(".settings-grid");
    await page.screenshot({ path: join(shots, "12-settings.png") });
    await page.locator(".overlay-close").click();
    await page.evaluate(() => window.__game.getState().returnToTitle());
    await page.waitForSelector(".title-screen");
    await page.getByRole("button", { name: "旧馆原声" }).click();
    await page.waitForSelector(".voices-frame");
    assert.equal(await page.locator(".voice-row").count(), 48);
    await page.locator(".voice-row").first().click();
    await page.waitForTimeout(120);
    assert.equal(await page.locator(".voice-row.is-playing").count(), 1);
    await page.locator(".voice-row.is-playing").click();
    await page.screenshot({ path: join(shots, "13-voices.png") });
    await page.locator(".overlay-close").click();
    await page.locator('[data-testid="continue-game"]').click();
    await page.waitForSelector(".game-screen");
  });

  await step("三层回廊、多出来的台阶与 E5 第二次变体", async () => {
    await page.evaluate((core) => window.__game.setState(core), richCore({
      scene: "floor3", phase: 3, notice: null, evidence: EVIDENCE, insights: INSIGHTS,
      edges: [], meta: { seenEndings: ["E4"] },
    }));
    await page.waitForTimeout(300);
    await page.screenshot({ path: join(shots, "14-floor3.png") });
    await page.locator(".hotspot-label").filter({ hasText: "多出来的台阶" }).click();
    await page.waitForSelector(".confirm-card");
    assert.match(await page.locator(".confirm-card").innerText(), /多出来的那一层/);
    await page.getByRole("button", { name: "继续往下走" }).click();
    await page.waitForSelector('.ending-screen[data-ending="E5"]');
    await page.waitForTimeout(400);
    assert.equal(await page.locator('.ending-screen[data-ending="E5"]').getAttribute("data-seen-before"), "false");
    await page.screenshot({ path: join(shots, "15-ending-lost-start.png") });
    for (let i = 0; i < 12 && (await page.locator(".ending-next").count()) > 0; i += 1) {
      await page.locator(".ending-next").click();
      await page.waitForTimeout(80);
    }
    await page.waitForSelector(".ending-rewind");
    const lostText = await page.locator(".ending-line").last().innerText();
    assert.match(lostText, /没有一道血/);
    await page.screenshot({ path: join(shots, "16-ending-lost-end.png") });
    await page.locator(".ending-rewind").click();
    await page.waitForSelector(".game-screen");
    assert.equal(await page.evaluate(() => window.__game.getState().scene), "floor3");
    await page.locator(".hotspot-label").filter({ hasText: "多出来的台阶" }).click();
    await page.getByRole("button", { name: "继续往下走" }).click();
    await page.waitForSelector('.ending-screen[data-ending="E5"]');
    await page.waitForTimeout(200);
    assert.equal(await page.locator('.ending-screen[data-ending="E5"]').getAttribute("data-seen-before"), "true");
  });

  await step("补测三个分支热点：回雨门、档案室的陈老师、天台出口", async () => {
    await page.evaluate((core) => window.__game.setState(core), richCore({ scene: "lobby" }));
    await page.waitForTimeout(220);
    await tapHotspot(page, "返回来时的雨门");
    assert.equal(await page.evaluate(() => window.__game.getState().scene), "gate");

    await page.evaluate(
      (core) => window.__game.setState(core),
      richCore({ scene: "archive", flags: { ...RICH_FLAGS, chen_softened: false } }),
    );
    await page.waitForTimeout(220);
    await tapHotspot(page, "灯影里的陈老师");
    await page.waitForSelector(".conversation-panel");
    assert.equal(await page.evaluate(() => window.__game.getState().conversation), "chen_archive");
    await page.locator(".conversation-panel .btn").filter({ hasText: "先不打扰" }).click();

    await page.evaluate((core) => window.__game.setState(core), richCore({ scene: "roof" }));
    await page.waitForTimeout(220);
    await tapHotspot(page, "回三层回廊");
    assert.equal(await page.evaluate(() => window.__game.getState().scene), "floor3");
  });

  await context.close();

  await step("手机 390×844：标题、舞台横滑、可触碰清单与证据列表", async () => {
    const mobile = await browser.newContext({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
    });
    const m = await mobile.newPage();
    m.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    m.on("pageerror", (err) => errors.push(`mobile pageerror: ${err.message}`));
    await m.goto(baseUrl, { waitUntil: "networkidle" });
    await m.waitForSelector(".title-screen");
    await m.waitForTimeout(300);
    await m.screenshot({ path: join(shots, "17-mobile-title.png") });
    await m.locator('[data-testid="new-game"]').click();
    await m.waitForSelector(".intro-layer");
    await m.getByRole("button", { name: /跳过序页/ }).click();
    await m.waitForSelector(".game-screen");
    await m.waitForTimeout(500);
    const layout = await m.evaluate(() => {
      const r = (s) => {
        const e = document.querySelector(s);
        if (!e) return null;
        const b = e.getBoundingClientRect();
        return { w: b.width, h: b.height, sw: e.scrollWidth, cw: e.clientWidth };
      };
      return {
        vw: innerWidth,
        docSW: document.documentElement.scrollWidth,
        stage: r(".stage-scroller"),
        context: r(".mobile-context"),
        nav: r(".mobile-nav"),
      };
    });
    assert.equal(layout.vw, 390);
    assert.equal(layout.docSW, 390);
    assert.ok(layout.stage && layout.stage.sw > layout.stage.cw, "stage should pan horizontally on mobile");
    assert.ok(layout.context && layout.context.w === 390);
    assert.ok(layout.nav && layout.nav.w === 390);
    assert.equal(await m.locator(".mobile-hotspot-chip").count(), 4);
    await m.screenshot({ path: join(shots, "18-mobile-gate.png") });
    await m.locator(".mobile-hotspot-chip").filter({ hasText: "没邮戳的信封" }).click();
    await m.waitForSelector(".dialogue-paper");
    await m.waitForTimeout(250);
    await m.screenshot({ path: join(shots, "19-mobile-dialogue.png") });
    await settleDialogue(m);
    await m.evaluate((core) => window.__game.setState(core), richCore({
      scene: "lobby", phase: 3, meta: { seenEndings: ["E4"] }, edges: [],
    }));
    await m.waitForTimeout(250);
    await m.locator(".mobile-nav button").filter({ hasText: "证据" }).click();
    await m.waitForSelector(".evidence-frame", { timeout: 15000 });
    await m.waitForTimeout(300);
    assert.ok((await m.locator(".evidence-list").count()) > 0, "mobile evidence should open in list mode");
    assert.equal(await m.locator(".evidence-list-stamp").count(), 13);
    await m.screenshot({ path: join(shots, "20-mobile-evidence-list.png") });
    const docWidthAfter = await m.evaluate(() => document.documentElement.scrollWidth);
    assert.equal(docWidthAfter, 390);
    await m.locator(".evidence-mode-switch button").filter({ hasText: "画布" }).click();
    await m.waitForSelector(".evidence-board");
    await m.waitForTimeout(400);
    await m.screenshot({ path: join(shots, "21-mobile-evidence-board.png") });
    await m.locator(".overlay-close").click();
    await m.locator(".mobile-nav button").filter({ hasText: "手记" }).click();
    await m.waitForSelector(".journal-frame");
    await m.locator(".journal-final-btn").click();
    await m.waitForSelector(".final-frame");
    await m.waitForTimeout(350);
    await m.screenshot({ path: join(shots, "22-mobile-final.png") });
    await mobile.close();
  });

  await step("手机横屏 844×390：标题、序页、场景与对白都能操作", async () => {
    const landscape = await browser.newContext({
      viewport: { width: 844, height: 390 },
      isMobile: true,
      hasTouch: true,
    });
    const l = await landscape.newPage();
    l.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    l.on("pageerror", (err) => errors.push(`landscape pageerror: ${err.message}`));
    await l.goto(baseUrl, { waitUntil: "networkidle" });
    await l.waitForSelector(".title-screen");
    await l.waitForTimeout(250);
    const titleBoxes = await l.evaluate(() => {
      const rect = (el) => {
        const r = el.getBoundingClientRect();
        return { top: r.top, bottom: r.bottom, left: r.left, right: r.right };
      };
      return {
        links: [...document.querySelectorAll(".title-links button")].map((el) => ({
          text: el.textContent?.trim(),
          ...rect(el),
        })),
        newGame: rect(document.querySelector('[data-testid="new-game"]')),
        vh: innerHeight,
        vw: innerWidth,
        docWidth: document.documentElement.scrollWidth,
      };
    });
    assert.equal(titleBoxes.docWidth, 844);
    assert.ok(titleBoxes.links.length >= 3);
    for (const box of [...titleBoxes.links, titleBoxes.newGame]) {
      assert.ok(box.top >= 0 && box.bottom <= titleBoxes.vh, `横屏标题按钮应在视口内：${JSON.stringify(box)}`);
      assert.ok(box.left >= 0 && box.right <= titleBoxes.vw);
    }
    await l.screenshot({ path: join(shots, "23-landscape-title.png") });
    await l.locator('[data-testid="new-game"]').click();
    await l.waitForSelector(".intro-layer");
    await l.waitForTimeout(250);
    const introBoxes = await l.evaluate(() => {
      const rect = (sel) => {
        const el = document.querySelector(sel);
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return { top: r.top, bottom: r.bottom, left: r.left, right: r.right };
      };
      return { book: rect(".intro-book"), skip: rect(".intro-skip"), primary: rect(".intro-actions .btn-primary"), vh: innerHeight };
    });
    for (const key of ["book", "skip", "primary"]) {
      const box = introBoxes[key];
      assert.ok(box && box.top >= 0 && box.bottom <= introBoxes.vh, `横屏序页元素应完整可见：${key}`);
    }
    await l.screenshot({ path: join(shots, "24-landscape-intro.png") });
    for (let i = 0; i < 4; i += 1) {
      await l.locator(".intro-actions .btn-primary").click();
      await l.waitForTimeout(90);
    }
    await l.waitForSelector(".game-screen");
    await l.waitForTimeout(350);
    const layout = await l.evaluate(() => {
      const box = (sel) => {
        const el = document.querySelector(sel);
        if (!el) return null;
        const r = el.getBoundingClientRect();
        const style = getComputedStyle(el);
        return { top: r.top, bottom: r.bottom, height: r.height, width: r.width, display: style.display };
      };
      return {
        viewport: box(".stage-viewport"),
        art: box(".art-space"),
        dock: box(".bottom-dock"),
        context: box(".mobile-context"),
        nav: box(".mobile-nav"),
        tools: box(".desktop-tools"),
        toolsVisible: [...document.querySelectorAll(".desktop-tools .tool-btn")].filter((el) => {
          const r = el.getBoundingClientRect();
          return r.width > 0 && r.height > 0 && r.top >= 0 && r.bottom <= innerHeight;
        }).length,
        docWidth: document.documentElement.scrollWidth,
      };
    });
    assert.equal(layout.docWidth, 844);
    assert.equal(layout.context.display, "none", "横屏改用桌面网格，不再显示竖排提示区");
    assert.equal(layout.nav.display, "none", "横屏改用桌面网格，不再显示手机底部导航");
    assert.equal(layout.toolsVisible, 7, "横屏桌面顶栏的 7 个工具按钮都应可见");
    assert.ok(layout.viewport.bottom <= layout.dock.top + 1, "舞台和物品栏不应重叠");
    assert.ok(layout.art.height <= layout.viewport.height + 1, "横屏场景应按 16:10 装入舞台高度");
    await l.locator(".hotspot-label").filter({ hasText: "没邮戳的信封" }).click();
    await l.waitForSelector(".dialogue-paper");
    await l.waitForTimeout(220);
    const paper = await l.locator(".dialogue-paper").boundingBox();
    const next = await l.locator(".dialogue-next").boundingBox();
    assert.ok(paper && paper.y >= 0 && paper.y + paper.height <= 390, "横屏对白纸应完整显示在视口内");
    assert.ok(next && next.y + next.height <= 390, "横屏“继续”按钮应可点");
    await l.screenshot({ path: join(shots, "25-landscape-dialogue.png") });
    await landscape.close();
  });

  assert.deepEqual(errors, [], `控制台/页面错误：${errors.slice(0, 5).join(" | ")}`);
  console.log(`\nE2E PASS — ${results.length} checks, 0 console errors`);
} catch (error) {
  console.error("\nE2E ABORTED");
  try {
    // 失败时保留最后 30 条控制台错误，便于定位。
    console.error("console errors:", errors.slice(-30));
  } catch {
    // ignore
  }
  process.exitCode = 1;
} finally {
  await browser.close();
  await server.close();
}
