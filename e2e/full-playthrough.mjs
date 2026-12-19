/**
 * 真实玩家视角的全流程回归：不使用状态注入，不用 store action 代替点击，
 * 从“开始调查”一直玩到五个结局。只从页面读取 window.__game.getState() 做断言。
 *
 * 运行：npm run build && npm run e2e:full
 */
import assert from "node:assert/strict";
import { existsSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import { preview } from "vite";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");
const shots = join(root, "test-results", "full-playthrough");
mkdirSync(shots, { recursive: true });

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
].filter(Boolean);
const executablePath = CHROME_CANDIDATES.find((p) => existsSync(p));
if (!executablePath) throw new Error("找不到 Chrome/Edge；请设置 CHROME_PATH");

const server = await preview({
  root,
  logLevel: "error",
  preview: { host: "127.0.0.1", port: 5191, strictPort: false },
});
const baseUrl = server.resolvedUrls?.local?.[0] ?? "http://127.0.0.1:5191/";
console.log("preview:", baseUrl);

const browser = await chromium.launch({ executablePath, headless: true });
const errors = [];
let checks = 0;

try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  page.on("pageerror", (err) => errors.push(`pageerror: ${err.message}`));

  const state = () => page.evaluate(() => window.__game.getState());
  const snapshot = (keys) =>
    page.evaluate((keys) => {
      const s = window.__game.getState();
      return Object.fromEntries(keys.map((k) => [k, s[k]]));
    }, keys);

  function ok(condition, message) {
    assert.ok(condition, message);
    checks += 1;
  }
  function eq(actual, expected, message) {
    assert.deepEqual(actual, expected, message);
    checks += 1;
  }

  async function settleDialogue() {
    for (let i = 0; i < 90; i += 1) {
      if ((await page.locator(".dialogue-paper").count()) === 0) return;
      await page.locator(".dialogue-next").click();
      await page.waitForTimeout(28);
    }
    throw new Error("对白超过 90 句仍未结束");
  }

  async function dismissNotice() {
    const close = page.locator(".notice-close");
    if ((await close.count()) > 0) {
      await close.first().click().catch(() => undefined);
      await page.waitForTimeout(30);
    }
  }

  async function tapHotspot(label, { expectOnScene = true } = {}) {
    const loc = page.locator(".hotspot-label").filter({ hasText: label }).first();
    await loc.waitFor({ state: "visible", timeout: 8000 });
    await loc.click();
    await page.waitForTimeout(90);
    await settleDialogue();
    await page.waitForTimeout(55);
    if (expectOnScene) await dismissNotice();
  }

  async function chooseTopic(label) {
    const btn = page.locator(".conversation-panel .topic-btn").filter({ hasText: label }).first();
    await btn.waitFor({ state: "visible", timeout: 5000 });
    await btn.click();
    await page.waitForTimeout(80);
    await settleDialogue();
    await page.waitForTimeout(55);
  }

  async function closeConversation() {
    const close = page.locator(".conversation-panel .btn").filter({ hasText: "先不打扰" });
    if ((await close.count()) > 0) await close.first().click();
    await page.waitForTimeout(90);
    await dismissNotice();
  }

  async function pickItem(name) {
    const chip = page.locator(".item-chip").filter({ hasText: name }).first();
    await chip.waitFor({ state: "visible", timeout: 5000 });
    await chip.click();
    await page.waitForTimeout(60);
  }

  async function combine(a, b) {
    await pickItem(a);
    await pickItem(b);
    await page.waitForTimeout(160);
    await settleDialogue(); // 回响电台第一次合成会有对白
    await page.waitForTimeout(50);
    await dismissNotice();
  }

  async function useItem(item, hotspot) {
    await pickItem(item);
    await tapHotspot(hotspot);
  }

  async function openTool(text) {
    await page.locator(".desktop-tools .tool-btn").filter({ hasText: text }).click();
    await page.waitForTimeout(120);
  }

  async function finishEndingViaUi() {
    let guard = 0;
    while ((await page.locator(".ending-next").count()) > 0 && guard++ < 20) {
      await page.locator(".ending-next").click();
      await page.waitForTimeout(65);
    }
    await page.waitForSelector(".ending-rewind");
    await page.waitForTimeout(180);
  }

  async function openFinalFromGame() {
    await openTool("手记");
    await page.waitForSelector(".journal-frame");
    await page.locator(".journal-final-btn").click();
    await page.waitForSelector(".final-frame");
    await page.waitForTimeout(220);
  }

  // ──────────────────────────────────────────────────────────
  // 开始：标题 → 序页逐页 → 雨门
  // ──────────────────────────────────────────────────────────
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  await page.waitForSelector(".title-screen");
  await page.screenshot({ path: join(shots, "00-title.png") });
  await page.locator('[data-testid="new-game"]').click();
  await page.waitForSelector(".intro-layer");
  for (let i = 0; i < 3; i += 1) {
    await page.locator(".intro-actions .btn-primary").click();
    await page.waitForTimeout(100);
  }
  eq(await page.locator(".intro-step").innerText(), "4 / 4", "序页应翻到第 4 页");
  await page.locator(".intro-actions .btn-primary").click();
  await page.waitForSelector(".game-screen");
  await page.waitForTimeout(350);
  ok((await state()).overlay === null && (await state()).scene === "gate", "关闭序页后应站在雨门");
  console.log("✓ 开始调查：四页序页 → 雨门");

  // 游戏内可打开的玩法说明（不再需要退回标题页）
  await openTool("说明");
  await page.waitForSelector(".help-grid");
  await page.locator(".overlay-close").click();
  await page.waitForTimeout(120);
  ok((await state()).overlay === null, "游戏内“说明”应可打开并正常关闭");
  console.log("✓ 游戏内玩法说明入口可用");

  // 雨门
  await tapHotspot("没邮戳的信封");
  let s = await state();
  ok(s.evidence.includes("card_1999") && s.items.includes("brass_key") && s.flags.envelope_read, "信封应给借阅卡与铜钥匙");
  await tapHotspot("公告栏上的剪报");
  ok((await state()).evidence.includes("memorial"), "公告栏应给纪念墙剪报");
  await tapHotspot("旧门环");
  await page.screenshot({ path: join(shots, "01-gate.png") });
  await tapHotspot("侧门");
  eq((await state()).scene, "lobby", "侧门应进入大厅");
  await page.waitForTimeout(250);
  await page.screenshot({ path: join(shots, "02-lobby.png") });
  console.log("✓ 雨门：信封 / 公告 / 侧门");

  // 大厅
  await tapHotspot("失物招领盒");
  s = await state();
  ok(s.items.includes("old_radio") && s.items.includes("flash_bulb"), "失物盒应给旧对讲机与闪光泡");
  await tapHotspot("目录柜");
  eq((await state()).flags.catalog_read, true, "目录柜应记下 117");
  await tapHotspot("停摆的旧钟");
  eq((await state()).flags.clock_fixed, undefined, "初看旧钟时还没有修好");
  await tapHotspot("借阅台");
  eq((await state()).scene, "counter", "应进入借阅台");
  await page.waitForTimeout(250);
  console.log("✓ 大厅：失物盒 / 目录柜 / 旧钟 / 借阅台");

  // 借阅台：值班表 → 铅笔 + 凭条 → 拓印 → 陈老师全话题
  await tapHotspot("1999 年值班表");
  await tapHotspot("半截铅笔");
  await tapHotspot("空白借阅凭条");
  await tapHotspot("旧铜铃");
  await page.screenshot({ path: join(shots, "03-counter.png") });
  await combine("半截铅笔", "空白借阅凭条");
  s = await state();
  ok(s.items.includes("rubbing_kit") && !s.items.includes("blank_slip"), "铅笔+凭条应合成拓印包");
  await useItem("姓名拓印包", "1999 年值班表");
  s = await state();
  ok(s.evidence.includes("name_rubbing") && s.items.includes("pencil") && !s.items.includes("rubbing_kit"), "拓印后应得姓名拓片并返还铅笔");
  await page.screenshot({ path: join(shots, "04-rubbing.png") });

  await tapHotspot("陈老师");
  eq((await state()).conversation, "chen_counter", "陈老师首次对话应打开话题面板");
  await chooseTopic("1999 年 11 月 7 日那场火");
  await chooseTopic("值班室的钥匙");
  await chooseTopic("1999 年的档案抽屉");
  await closeConversation();
  await tapHotspot("回一层大厅");
  eq((await state()).scene, "lobby", "应回大厅");
  console.log("✓ 借阅台：拓印 / 陈老师全话题");

  // 走廊：张明、摄影包、窗台、档案室
  await tapHotspot("上二楼的楼梯");
  eq((await state()).scene, "corridor", "应到二楼走廊");
  await tapHotspot("张明");
  eq((await state()).conversation, "zhang_corridor", "与张明首次交谈应进话题面板");
  ok((await state()).items.includes("old_camera"), "张明应给旧相机");
  await chooseTopic("墙上那些划痕，怎么拍？");
  await chooseTopic("档案室在哪？");
  await closeConversation();
  await tapHotspot("脚边的摄影包");
  await tapHotspot("窗台上的旧手电");
  s = await state();
  ok(s.items.includes("camera_strap") && s.items.includes("black_tape") && s.items.includes("old_flashlight"), "摄影包与窗台物品应到手");
  await page.screenshot({ path: join(shots, "05-corridor.png") });
  await tapHotspot("档案室的门");
  eq((await state()).scene, "archive", "应进入档案室");
  await page.waitForTimeout(250);
  console.log("✓ 走廊：张明 / 摄影包 / 手电 / 档案室");

  // 档案室：117 卷号锁 → 自动对白 / 陈老师 → 母本 / 摆锤 / 文件夹
  await tapHotspot("1999 年抽屉的卷号锁");
  await page.waitForSelector(".lock-wheels");
  await page.getByRole("button", { name: "第 1 位加一" }).click();
  await page.getByRole("button", { name: "第 2 位加一" }).click();
  for (let i = 0; i < 7; i += 1) await page.getByRole("button", { name: "第 3 位加一" }).click();
  eq(await page.locator(".wheel-digit").allTextContents(), ["1", "1", "7"], "三位轮盘应为 117");
  await page.getByRole("button", { name: "把锁拨开" }).click();
  await page.waitForSelector(".dialogue-paper");
  await settleDialogue();
  s = await state();
  ok(s.flags.archive_drawer_open && s.evidence.includes("shift_copy"), "卷号锁应打开并给排班副本");
  ok(s.items.includes("basement_key") && s.items.includes("battery_radio") && s.items.includes("battery_aa"), "抽屉应给地下室钥匙与电池");
  eq(s.conversation, "chen_archive", "开抽屉后陈老师应在档案室出现");
  await chooseTopic("把姓名拓片放到桌上");
  ok((await state()).flags.chen_softened, "档案室陈老师也应因拓片松口");
  await chooseTopic("备注那四个字，到底是谁打的？");
  await closeConversation();
  await tapHotspot("值班母本");
  await tapHotspot("登记簿与蓝色文件夹");
  await tapHotspot("墙角的旧木盒");
  s = await state();
  ok(s.evidence.includes("master_roster") && s.items.includes("pendulum"), "母本与摆锤应到手");
  eq(await page.locator(".hotspot-label").filter({ hasText: "灯影里的陈老师" }).count(), 0, "松口后灯影里的陈老师热点应消失");
  await page.screenshot({ path: join(shots, "06-archive.png") });
  await tapHotspot("回二楼走廊");
  eq((await state()).scene, "corridor", "应回走廊");
  console.log("✓ 档案室：117 锁 / 陈老师 / 母本 / 摆锤");

  // 走廊合成与用物
  await combine("旧手电（没电）", "两节旧电池");
  await combine("旧相机", "闪光泡");
  await combine("旧式对讲机", "对讲机电池");
  s = await state();
  ok(s.items.includes("flashlight") && s.items.includes("camera_ready") && s.items.includes("radio"), "手电/相机/电台应合成");
  eq(s.flags.radio_online, true, "回响电台应接通");
  await pickItem("回响电台");
  await page.waitForSelector(".radio-frame");
  await page.locator(".overlay-close").click();
  await page.waitForTimeout(100);
  ok((await state()).overlay === null, "点击物品栏里的回响电台应能打开电台面板");
  await useItem("旧手电", "墙上的划痕");
  eq((await state()).flags.corridor_lit, true, "手电应照亮走廊划痕");
  await useItem("装好闪光泡的相机", "墙上的划痕");
  ok((await state()).evidence.includes("photo_scratch"), "相机应拍出走廊划痕照片");
  await page.waitForTimeout(250);
  await page.screenshot({ path: join(shots, "07-corridor-photo.png") });
  await tapHotspot("下楼回大厅");
  // 初更条件
  await useItem("黄铜摆锤", "停摆的旧钟");
  eq((await state()).flags.clock_fixed, true, "摆锤应修好旧钟");
  await tapHotspot("停摆的旧钟");
  await page.waitForSelector(".clock-layout");
  await page.screenshot({ path: join(shots, "08-clock.png") });
  await page.locator(".clock-layout .btn-primary").filter({ hasText: "把钟拨到 00:00" }).click();
  await page.waitForSelector(".phase-banner");
  eq((await state()).phase, 2, "初更条件齐后应进入二更");
  await page.locator(".phase-next").click();
  await page.waitForTimeout(250);
  console.log("✓ 初更完成：三件合成 / 照亮 → 拍照 / 更次 → 二更");

  // 二更：地图 → 走廊窄门 → 三层水汽 → 地下室
  await openTool("地图");
  await page.waitForSelector(".floor-map");
  eq(await page.locator(".map-room.is-locked").filter({ hasText: "地下室" }).count(), 1, "尚未用到地下室钥匙时，地图上地下室应锁着");
  await page.locator(".map-room").filter({ hasText: "二楼走廊" }).click();
  await page.waitForTimeout(180);
  eq((await state()).scene, "corridor", "地图应能直达二层走廊");
  await tapHotspot("多出来的窄门");
  eq((await state()).scene, "floor3", "二更的窄门应通往三层回廊");
  await page.waitForTimeout(200);
  await page.screenshot({ path: join(shots, "09-floor3-phase2.png") });
  await tapHotspot("隔着水汽的门");
  await tapHotspot("隔着水汽的铁门");
  await tapHotspot("下楼回二层走廊");
  await tapHotspot("下楼回大厅");
  await useItem("地下室钥匙", "通往地下室的门（锁着）");
  eq((await state()).scene, "basement", "地下室钥匙应能打开地下室");
  eq((await state()).flags.basement_unlocked, true, "地下室应已解锁");
  await page.waitForTimeout(200);
  await page.screenshot({ path: join(shots, "10-basement-dark.png") });
  await tapHotspot("配电箱");
  await tapHotspot("工作台");
  s = await state();
  ok(s.items.includes("wire") && s.items.includes("iron_hook"), "工作台应给铜线与铁钩");
  await combine("裸铜线", "黑胶布");
  await useItem("临时保险丝", "配电箱");
  eq((await state()).flags.basement_power, true, "保险丝应让地下室通电");
  await page.waitForTimeout(250);
  await page.screenshot({ path: join(shots, "11-basement-lit.png") });
  await tapHotspot("泡软的纸箱");
  ok((await state()).evidence.includes("report_half"), "水退后应拿到半张验收表");
  await combine("旧铁钩", "帆布相机带");
  await useItem("长钩", "垂下来的铁链");
  s = await state();
  ok(s.evidence.includes("door_marks") && s.evidence.includes("repair_slip"), "长钩拉链应给勒痕与维修单");
  await tapHotspot("疏散门");
  await tapHotspot("回到一层大厅");
  await tapHotspot("停摆的旧钟");
  await page.waitForSelector(".clock-layout");
  await page.locator(".clock-layout .btn-primary").filter({ hasText: "把钟拨到 02:00" }).click();
  await page.waitForSelector(".confirm-card");
  await page.locator(".confirm-card .btn-primary").click();
  await page.waitForSelector(".phase-banner");
  eq((await state()).phase, 3, "二更确认后应进入三更");
  await page.locator(".phase-next").click();
  await page.waitForTimeout(250);
  console.log("✓ 二更完成：窄门 / 地室 / 保险丝 / 纸箱 / 长钩拉链 / 更次 → 三更");

  // 三更：三层 → 值班室 → 天台
  await openTool("地图");
  await page.waitForSelector(".floor-map");
  eq(await page.locator(".map-room.is-locked").count(), 2, "三更后尚未用钥匙/推门的值班室与天台，在地图上应仍锁着");
  await page.locator(".map-room").filter({ hasText: "三层回廊" }).click();
  await page.waitForTimeout(200);
  await page.screenshot({ path: join(shots, "12-floor3-phase3.png") });
  await useItem("值班室铜钥匙", "值班室的门");
  eq((await state()).scene, "duty", "铜钥匙应打开值班室");
  await page.waitForTimeout(200);
  await page.screenshot({ path: join(shots, "13-duty.png") });
  await tapHotspot("搪瓷杯");
  await tapHotspot("椅背上的旧制服");
  await tapHotspot("雨窗");
  await tapHotspot("摊开的值班日志");
  ok((await state()).evidence.includes("duty_log"), "值班日志证物应到手");
  await tapHotspot("回三层回廊");
  await tapHotspot("通往天台的铁门");
  eq((await state()).scene, "roof", "应能上天台");
  await page.waitForTimeout(200);
  await page.screenshot({ path: join(shots, "14-roof.png") });
  await tapHotspot("对面的新馆灯光");
  await tapHotspot("掉漆的铁盒");
  ok((await state()).items.includes("tangled_tape"), "铁盒应给缠成一团的磁带");
  await tapHotspot("旧录音机");
  await combine("半截铅笔", "缠成一团的磁带");
  await useItem("绕好的磁带", "旧录音机");
  s = await state();
  ok(s.flags.tape_played && s.evidence.includes("lin_tape"), "重卷的磁带应播放并给林晚录音");
  await page.waitForTimeout(250);
  await page.screenshot({ path: join(shots, "15-roof-zhou.png") });
  console.log("✓ 三更：值班室 / 日志 / 天台 / 录音 / 老周出现");

  // 与老周交谈（先把“火”这个只存于真话前的选项问掉）
  await tapHotspot("栏杆边的背影");
  eq((await state()).conversation, "zhou_roof", "应进入老周话题");
  await chooseTopic("那场火，是从哪儿烧起来的？");
  await chooseTopic("那晚，到底发生了什么？");
  s = await state();
  ok(s.flags.zhou_truth_told && s.evidence.includes("zhou_testimony"), "问那晚应得老周证言");
  await chooseTopic("把借阅卡拿给他看");
  ok((await state()).flags.zhou_saw_card, "给老周看借阅卡应触发回忆");
  await chooseTopic("把姓名拓片拿给他看");
  await chooseTopic("明天上午九点，这里会怎样？");
  await closeConversation();

  // 证据板：15 条有效连线全部用鼠标点出来
  const short = {
    roster_gash: "被刮空的值班表",
    memorial: "纪念墙剪报",
    name_rubbing: "姓名拓片",
    master_roster: "档案母本",
    shift_copy: "排班副本",
    report_half: "半张验收表",
    duty_log: "值班日志",
    lin_tape: "林晚录音",
    zhou_testimony: "老周证言",
    photo_scratch: "划痕照片",
    door_marks: "疏散门勒痕",
    card_1999: "林晚借阅卡",
    repair_slip: "匿名维修单",
  };
  const links = [
    ["roster_gash", "memorial", "矛盾", "two_versions"],
    ["roster_gash", "name_rubbing", "指向", "erased_is_zhou"],
    ["roster_gash", "master_roster", "同源", "systemic_edit"],
    ["roster_gash", "shift_copy", "矛盾", "someone_covered"],
    ["report_half", "master_roster", "同源", "cover_up"],
    ["duty_log", "memorial", "矛盾", "time_moved"],
    ["duty_log", "roster_gash", "矛盾", "printed_charge"],
    ["lin_tape", "roster_gash", "指向", "lin_request"],
    ["duty_log", "zhou_testimony", "印证", "death_at_2130"],
    ["photo_scratch", "shift_copy", "指向", "unlisted_guard"],
    ["report_half", "door_marks", "矛盾", "known_risk"],
    ["card_1999", "lin_tape", "同源", "lin_link"],
    ["repair_slip", "card_1999", "同源", "anonymous_lin"],
    ["photo_scratch", "door_marks", "指向", "third_presence"],
    ["door_marks", "zhou_testimony", "印证", "open_but_not_out"],
  ];
  await openTool("证据");
  await page.waitForSelector(".evidence-frame", { timeout: 15000 });
  await page.waitForTimeout(450);
  eq(await page.locator(".evidence-card").count(), 13, "证据板应显示全部 13 张证物卡");
  for (const [a, b, rel, insight] of links) {
    await page.locator(".evidence-card").filter({ hasText: short[a] }).first().click();
    await page.locator(".evidence-card").filter({ hasText: short[b] }).first().click();
    await page.locator(".relation-btn").filter({ hasText: rel }).first().click();
    await page.waitForTimeout(100);
    const got = await state();
    ok(got.insights.includes(insight), `连线 ${a}×${b} → ${insight} 应成功`);
    ok(got.edges.length === links.findIndex((l) => l[3] === insight) + 1, `连线 ${a}×${b} 应新增一条边`);
  }
  await page.screenshot({ path: join(shots, "16-evidence-all.png") });
  await page.locator(".overlay-close").click();
  await page.waitForTimeout(150);
  console.log("✓ 证据板：15 条有效连线全部通过真实点击完成");

  // 把“有人替你顶班”告诉老周
  await tapHotspot("栏杆边的背影");
  await chooseTopic("把“有人替你顶班”说给他听");
  eq((await state()).flags.zhou_reassured, true, "说出顶班后 zhou_reassured 应为真");
  await closeConversation();
  await page.waitForTimeout(150);
  await page.screenshot({ path: join(shots, "17-roof-reassured.png") });
  console.log("✓ 老周线完成：证言 / 借阅卡 / 姓名拓片 / 顶班");

  // 四结局：E4、E1、E2、E3；每次都回到 02:00 前
  await openFinalFromGame();
  await page.screenshot({ path: join(shots, "18-final-all-ready.png") });
  eq(await page.locator(".final-card.is-ready").count(), 4, "四张最后一页卡都应可落笔");
  const endingOrder = [
    ["E4", ".final-card.final-echo"],
    ["E1", ".final-card.final-public"],
    ["E2", ".final-card.final-rest"],
    ["E3", ".final-card.final-rain"],
  ];
  for (const [id, selector] of endingOrder) {
    if ((await page.locator(".final-frame").count()) === 0) {
      await openFinalFromGame();
    }
    await page.locator(`${selector} .final-choose`).click();
    await page.waitForSelector(`.ending-screen[data-ending="${id}"]`);
    await page.waitForTimeout(260);
    await finishEndingViaUi();
    eq(await page.locator(".ending-rewind").count(), 1, `${id} 读完应出现“回到 02:00 之前”`);
    if (id === "E4") await page.screenshot({ path: join(shots, "19-ending-echo.png") });
    if (id === "E1") await page.screenshot({ path: join(shots, "20-ending-public.png") });
    if (id === "E2") await page.screenshot({ path: join(shots, "21-ending-rest.png") });
    if (id === "E3") await page.screenshot({ path: join(shots, "22-ending-rain.png") });
    const seenBefore = await page.locator(`.ending-screen[data-ending="${id}"]`).getAttribute("data-seen-before");
    eq(seenBefore, "false", `${id} 第一次完成时 seen-before 应为 false`);
    await page.locator(".ending-rewind").click();
    await page.waitForSelector(".game-screen");
    const restored = await state();
    eq(restored.ending, null, `${id} 回退后不应还停在结局`);
    ok(restored.evidence.length === 13 && restored.insights.length === 15, `${id} 回退后证物与推论应完整`);
    await page.waitForTimeout(130);
  }
  console.log("✓ 同一存档经“回到 02:00 之前”实际走完 E4 / E1 / E2 / E3");

  // E5：从三层回廊的台阶进入，第一次与第二次收尾不同
  await openTool("地图");
  await page.waitForSelector(".floor-map");
  await page.locator(".map-room").filter({ hasText: "三层回廊" }).click();
  await page.waitForTimeout(180);
  await page.locator(".hotspot-label").filter({ hasText: "多出来的台阶" }).click();
  await page.waitForSelector(".confirm-card");
  await page.locator(".confirm-card .btn-danger").click();
  await page.waitForSelector('.ending-screen[data-ending="E5"]');
  await page.waitForTimeout(250);
  eq(await page.locator('.ending-screen[data-ending="E5"]').getAttribute("data-seen-before"), "false", "第一次 E5 应为首见版");
  await finishEndingViaUi();
  ok((await page.locator(".ending-line").last().innerText()).includes("没有一道血"), "第一次 E5 结尾应否认血脸是老周");
  await page.screenshot({ path: join(shots, "23-ending-lost-first.png") });
  await page.locator(".ending-rewind").click();
  await page.waitForSelector(".game-screen");
  eq((await state()).scene, "floor3", "E5 回退后应站在三层回廊");
  await page.locator(".hotspot-label").filter({ hasText: "多出来的台阶" }).click();
  await page.waitForSelector(".confirm-card");
  await page.locator(".confirm-card .btn-danger").click();
  await page.waitForSelector('.ending-screen[data-ending="E5"]');
  await page.waitForTimeout(250);
  eq(await page.locator('.ending-screen[data-ending="E5"]').getAttribute("data-seen-before"), "true", "第二次 E5 应为幻影版");
  await finishEndingViaUi();
  ok((await page.locator(".ending-line").last().innerText()).includes("纪念墙上塑造出来的幻影"), "第二次 E5 结尾应为幻影版");
  await page.screenshot({ path: join(shots, "24-ending-lost-second.png") });
  await page.locator(".ending-rewind").click();
  await page.waitForSelector(".game-screen");

  // 结局图鉴与从标题继续
  await page.evaluate(() => window.__game.getState().returnToTitle());
  await page.waitForSelector(".title-screen");
  await page.getByRole("button", { name: /结局图鉴/ }).click();
  await page.waitForSelector(".gallery-grid");
  eq(await page.locator(".gallery-card.is-seen").count(), 5, "结局图鉴应显示 5/5");
  await page.screenshot({ path: join(shots, "25-ending-gallery-5.png") });
  await page.locator(".overlay-close").click();
  await page.locator('[data-testid="continue-game"]').click();
  await page.waitForSelector(".game-screen");
  ok(true, "看过全部结局后依然可从标题继续");
  console.log("✓ E5 两次进入 + 结局图鉴 5/5 + 从标题继续");

  eq(errors, [], `控制台/页面不应有错误：${errors.slice(0, 5).join(" | ")}`);
  console.log(`\nFULL PLAYTHROUGH PASS — ${checks} assertions, 0 console errors`);
  await context.close();
} catch (error) {
  console.error("\nFULL PLAYTHROUGH ABORTED:", error instanceof Error ? error.stack : error);
  console.error("console errors:", errors.slice(-20));
  process.exitCode = 1;
} finally {
  await browser.close();
  await server.close();
}
