import { useGame } from "../game/store";
import { OverlayFrame } from "./OverlayFrame";

export function CreditsPanel() {
  const close = useGame((s) => s.closeOverlay);
  return (
    <OverlayFrame
      title="制作与致谢"
      kicker="改编与素材说明"
      subtitle="故事里的人还住在这栋旧馆。我们把门打开，换了一种走进去的办法。"
      onClose={close}
      size="large"
    >
      <div className="credits-grid">
        <section>
          <h3>原作</h3>
          <p>
            《校园怪谈之旧馆回响》（internal slug <code>memory-corridor</code>）及其剧本、人物设定、五个结局的文本方向、
            48 句角色配音、背景音乐与 5 个音效，来自原来的《校园怪谈之旧馆回响》工程（原稿已归档为
            <code>原工程快照-20261218</code>）。
          </p>
          <p>
            原作的校名、馆名、人物与情节均为虚构。本作《雾屿回声：旧馆回响 · 雾夜手记》是基于本地原工程的改版：
            改为手绘点触、非线性场景、物品组合与证据关联图；不更改原作的核心事实、不丑化死者。
          </p>
        </section>
        <section>
          <h3>新版制作</h3>
          <p>
            玩法重构、场景与谜题设计、剧本改编、证据图、回响电台、界面与程序由本次《雾屿回声》改版完成。
            场景、证物卡图、物品小图、标题与结局插画均为本工程内的原创内联 SVG；仅有的两张外部位图是
            E5 幻影突脸图 <code>public/img/scare_e5_phantom.jpg</code> 与档案室幻觉突脸图
            <code>public/img/scare_chen_phantom.jpg</code>，均由团队成员提供（2026-12-18），
            来源与可识别性在公开上线前需补登记确认。
          </p>
          <p>
            工具：React 18、Vite 5、TypeScript、Zustand、Vitest、Playwright Core；字体子集为
            <strong> Ma Shan Zheng </strong>（SIL Open Font License 1.1，许可证随包附于
            <code>public/fonts/OFL-MaShanZheng.txt</code>）。
          </p>
        </section>
        <section>
          <h3>原声与音乐：来源与授权提醒</h3>
          <p>
            <strong>背景音乐</strong>：《扭曲的梦境》。原文件内嵌元数据为“森水垚 / 专辑《梦魇师：克苏鲁的故事》”；
            原作工程内未发现许可文件、来源 URL 或再分发声明。本改版按“尽量保留”的委托在本地沿用，
            <strong>公开上线、商用或再分发前，请向权利人确认授权</strong>；若未获授权，请替换为原创音乐。
          </p>
          <p>
            <strong>开始与结局配乐</strong>：《Hi》。来自用户提供的本地文件 <code>Hi_TEMPOREX.mp3</code>，
            内嵌元数据为 TEMPOREX / Joseph N. Flores、专辑《Care (Explicit)》。用于标题页、新游戏序页与五种结局，
            让调查之外的两端也有音乐。其再分发授权同样需要在公开前确认。
          </p>
          <p>
            <strong>角色原声</strong>：48 句 MP3 来自原工程，由原 <code>tools/build_voices.py</code> 调用 edge-tts
            的四种神经音色生成并作角色化后期（老周 23、陈老师 12、张明 12、林晚 1，共 267.56 秒）。
            技术来源有记录，但服务条款与再分发许可需在公开前自行确认；本作没有重新合成或冒充真人录音。
          </p>
          <p>
            <strong>音效</strong>：雨循环、双钟、心跳、获得提示与惊吓音由原 <code>tools/build_sfx.py</code>
            以 numpy/scipy 程序化合成，无外部采样。新作的翻纸、落针、系线等轻提示与
            E5 突脸的加速心跳为 WebAudio 现场合成，不另带素材。
          </p>
        </section>
        <section>
          <h3>我们刻意留下的</h3>
          <ul>
            <li>值班表上被刮空的名字，与打印的“擅离职守”四字。</li>
            <li>21:30 的“胸口发闷，先去躺一会儿”和后面三格空白。</li>
            <li>不具名、不给正脸、不是反派的顶班人。</li>
            <li>老周不要“因公殉职”的牌坊，只要那四个字从名字旁消失。</li>
            <li>不把“胸闷”确诊成心梗，不把“推论”伪装成旁白定论。</li>
          </ul>
        </section>
        <section>
          <h3>技术来源（原工程审计摘要）</h3>
          <p>
            原作是 React 18 + TypeScript + Vite + Zustand 的纯前端文字叙事；审计时 13 个测试文件、93 项测试通过；
            音频共 54 个 MP3、5,003,301 字节（约 8 分 23 秒）。原作的图片原稿目录已缺失，CREDITS 中部分说明
            与当前实现/正文并不一致，因此本作没有沿用旧图与旧 CREDITS 的错误说法，而是重新绘制并重写了说明。
            本作现共 55 个音频文件：原 54 个 MP3，加用户提供的新配乐《Hi》。
          </p>
        </section>
      </div>
      <p className="credits-end">灯亮时，记得看一眼杯子。灯灭以后，记得那个名字。</p>
    </OverlayFrame>
  );
}
