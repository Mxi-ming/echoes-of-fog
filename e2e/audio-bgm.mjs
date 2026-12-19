/**
 * 真实浏览器音频链路验收：标题 → 序页 → 馆内 → 结局 → 回退 / 标题，
 * 以及音乐开关。只通过 window.__audio 的只读快照断言，不修改音频实现。
 *
 * 运行：npm run e2e:audio（需要本机 Chrome/Edge）
 */
import assert from "node:assert/strict";
import { existsSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import { createServer } from "vite";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const shots = join(root, "test-results", "audio");
mkdirSync(shots, { recursive: true });

const exe = [process.env.CHROME_PATH, "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe"]
  .filter(Boolean)
  .find((p) => existsSync(p));
if (!exe) throw new Error("找不到 Chrome/Edge");

const server = await createServer({
  root,
  logLevel: "error",
  server: { host: "127.0.0.1", port: 5197, strictPort: false },
});
await server.listen();
const browser = await chromium.launch({ executablePath: exe, headless: true });
const errors = [];
let checks = 0;

try {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  page.on("pageerror", (e) => errors.push(e.message));
  const bgm = () => page.evaluate(() => window.__audio.getBgmSnapshot());
  const ok = (cond, msg) => { assert.ok(cond, msg); checks += 1; };
  const eq = (a, b, msg) => { assert.deepEqual(a, b, msg); checks += 1; };
  const wait = (ms) => page.waitForTimeout(ms);

  await page.goto(server.resolvedUrls.local[0], { waitUntil: "networkidle" });
  await page.waitForSelector(".title-screen");
  await wait(250);
  let s = await bgm();
  console.log("标题（首次手势前）", s);
  eq(s.track, "hi", "标题页选曲应为 Hi");
  ok(/bgm_hi_temporex\.mp3(?:\?|$)/.test(s.src), `标题 BGM 文件应为新曲：${s.src}`);
  eq(s.loop, true, "标题配乐应循环");
  ok(s.readyState >= 2, "标题配乐应已可播放（metadata/loaded）");

  // 第一次点击既唤醒标题配乐，也进入新游戏序页；序页继续用 Hi。
  await page.locator('[data-testid="new-game"]').click();
  await page.waitForSelector(".intro-layer");
  await wait(650);
  s = await bgm();
  console.log("序页", s);
  eq(s.track, "hi", "新游戏序页应继续用 Hi");
  eq(s.paused, false, "第一次用户手势后配乐应真正开始播放");
  ok(s.volume > 0.05, `配乐音量应升起（实际 ${s.volume}）`);
  const introTime = s.currentTime;
  await wait(350);
  s = await bgm();
  ok(s.currentTime > introTime + 0.1, "序页时配乐时间应继续前进");
  await page.screenshot({ path: join(shots, "01-title-intro-hi.png") });

  // 逐页翻完序页 → 进入馆内，切回原曲《扭曲的梦境》。
  for (let i = 0; i < 4; i += 1) {
    await page.locator(".intro-actions .btn-primary").click();
    await wait(100);
  }
  await page.waitForSelector(".game-screen");
  await wait(500);
  s = await bgm();
  console.log("馆内", s);
  eq(s.track, "game", "进入馆内后应使用原调查曲");
  ok(/bgm_twisted_dream\.mp3(?:\?|$)/.test(s.src), "馆内曲应为《扭曲的梦境》");
  eq(s.paused, false, "馆内配乐应在播放");
  const gameTime = s.currentTime;
  await wait(350);
  s = await bgm();
  ok(s.currentTime > gameTime + 0.1, "馆内配乐时间应继续前进");

  // 设置里关掉、再打开背景音乐：音量归零、再恢复，曲目不丢。
  await page.locator(".desktop-tools .tool-btn").filter({ hasText: "设置" }).click();
  await page.waitForSelector(".settings-grid");
  const musicRow = page.locator(".toggle-row").filter({ hasText: "背景音乐" }).first();
  await musicRow.locator(".toggle-copy").click();
  await wait(550);
  eq(await page.evaluate(() => window.__game.getState().settings.music), false, "音乐开关应关闭");
  s = await bgm();
  ok(s.volume < 0.02, `关闭音乐后应淡出（实际 ${s.volume}）`);
  await musicRow.locator(".toggle-copy").click();
  await wait(850);
  eq(await page.evaluate(() => window.__game.getState().settings.music), true, "音乐开关应重新打开");
  s = await bgm();
  eq(s.paused, false, "重新打开音乐后应继续播放");
  ok(s.volume > 0.1, `重新打开音乐后音量应回来（实际 ${s.volume}）`);
  await page.screenshot({ path: join(shots, "02-settings-music.png") });
  await page.locator(".overlay-close").click();
  await wait(120);

  // 准备一个满足 E4 的存档，直接进入结局页验证 Hi。
  const ev = ["memorial","roster_gash","master_roster","shift_copy","name_rubbing","photo_scratch","report_half","door_marks","repair_slip","card_1999","duty_log","lin_tape","zhou_testimony"];
  const ins = ["two_versions","erased_is_zhou","systemic_edit","someone_covered","cover_up","time_moved","printed_charge","lin_request","death_at_2130","unlisted_guard","known_risk","lin_link","anonymous_lin","third_presence","open_but_not_out"];
  await page.evaluate(({ ev, ins }) => {
    window.__game.setState({
      screen: "game", started: true, scene: "roof", phase: 3, overlay: null, notice: null,
      dialogue: null, conversation: null, selectedItem: null, confirm: null, phaseBanner: null,
      checkpoint: null, ending: null, evidence: ev, insights: ins, edges: [],
      items: ["brass_key","pencil","flashlight","camera_ready","radio","long_hook","fuse_kit"],
      flags: { intro_seen: true, envelope_read: true, clock_fixed: true, archive_drawer_open: true,
        basement_unlocked: true, basement_power: true, duty_unlocked: true, roof_unlocked: true,
        chest_opened: true, tape_played: true, radio_online: true, zhou_reassured: true,
        zhou_truth_told: true, chen_softened: true },
      meta: { seenEndings: [] },
    });
    window.__game.getState().startEnding("E4");
  }, { ev, ins });
  await page.waitForSelector('.ending-screen[data-ending="E4"]');
  await wait(550);
  s = await bgm();
  console.log("E4 结局", s);
  eq(s.track, "hi", "结局页应切到 Hi");
  eq(s.paused, false, "结局配乐应在播放");
  const endTime = s.currentTime;
  await wait(350);
  s = await bgm();
  ok(s.currentTime > endTime + 0.1, "结局配乐时间应继续前进");
  await page.screenshot({ path: join(shots, "03-ending-hi.png") });

  // 读完 E4 后回到 02:00 前：应恢复馆内原曲。
  for (let i = 0; i < 15 && (await page.locator(".ending-next").count()) > 0; i += 1) {
    await page.locator(".ending-next").click();
    await wait(60);
  }
  await page.waitForSelector(".ending-rewind");
  await page.locator(".ending-rewind").click();
  await page.waitForSelector(".game-screen");
  await wait(500);
  s = await bgm();
  console.log("结局回退", s);
  eq(s.track, "game", "结局回退后应回到馆内原曲");
  eq(s.paused, false, "结局回退后配乐应继续播放");

  // 回标题：应再次切回 Hi，而且不是重新点才加载的空白状态。
  await page.evaluate(() => window.__game.getState().returnToTitle());
  await page.waitForSelector(".title-screen");
  await wait(450);
  s = await bgm();
  console.log("回到标题", s);
  eq(s.track, "hi", "回到标题应恢复 Hi");
  eq(s.paused, false, "回标题后 Hi 应在播放");
  ok(/bgm_hi_temporex\.mp3(?:\?|$)/.test(s.src), "回标题后音源仍是 Hi");

  eq(errors, [], `控制台/页面错误：${errors.slice(0, 5).join(" | ")}`);
  console.log(`\nAUDIO BGM PASS — ${checks} assertions, 0 console errors`);
  await ctx.close();
} catch (e) {
  console.error("AUDIO BGM FAILED", e);
  console.error("console errors:", errors.slice(-20));
  process.exitCode = 1;
} finally {
  await browser.close();
  await server.close();
}
