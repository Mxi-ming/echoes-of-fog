import { TitleScene } from "../art/TitleScene";
import { audio } from "../game/audio";
import { useGame } from "../game/store";
import { IconArrowRight, IconGear, IconPlay } from "./Icons";

export function TitleScreen() {
  const started = useGame((s) => s.started);
  const endingId = useGame((s) => s.ending?.id ?? null);
  const seenCount = useGame((s) => s.meta.seenEndings.length);
  const requestNewGame = useGame((s) => s.requestNewGame);
  const continueGame = useGame((s) => s.continueGame);
  const openOverlay = useGame((s) => s.openOverlay);

  return (
    <div className="title-screen">
      <div className="title-bg" aria-hidden="true">
        <TitleScene />
      </div>
      <div className="title-shade" aria-hidden="true" />

      <header className="title-header">
        <span className="title-imprint">南江大学 · 钟楼旧馆</span>
        <button
          className="title-settings icon-btn"
          onClick={() => openOverlay("settings")}
          aria-label="打开设置"
          title="设置"
        >
          <IconGear size={21} />
        </button>
      </header>

      <main className="title-main">
        <div className="title-copy">
          <span className="title-eyebrow">手绘点触解谜 · 旧馆重制</span>
          <h1 className="title-logo">
            <span className="title-big brush">雾屿回声</span>
            <span className="title-sub">旧馆回响 · 雾夜手记</span>
          </h1>
          <p className="title-lead">
            推土机还有六个小时进场。
            <br />
            旧馆想把三十年前的那个雨夜，再讲一遍。
            <br />
            <em>这一次，不能只听。</em>
          </p>
          <div className="title-actions">
            {started ? (
              <button
                className="btn btn-primary btn-title-main"
                onClick={() => {
                  audio.ui("page");
                  continueGame();
                }}
                data-testid="continue-game"
              >
                <IconPlay size={18} />
                {endingId ? "回到这一页结局" : "继续手记"}
              </button>
            ) : null}
            <button
              className={`btn ${started ? "btn-paper" : "btn-primary"} btn-title-main`}
              onClick={() => {
                audio.ui("page");
                requestNewGame();
              }}
              data-testid="new-game"
            >
              {started ? "重新开始这一夜" : "开始调查"}
              <IconArrowRight size={18} />
            </button>
          </div>
          <nav className="title-links" aria-label="标题页其他入口">
            <button onClick={() => openOverlay("voices")}>旧馆原声</button>
            <button onClick={() => openOverlay("help")}>玩法说明</button>
            <button onClick={() => openOverlay("endingGallery")}>结局图鉴{seenCount > 0 ? ` · ${seenCount}/5` : ""}</button>
            <button onClick={() => openOverlay("credits")}>制作与致谢</button>
          </nav>
        </div>
      </main>

      <footer className="title-foot">
        <span>改编自《校园怪谈之旧馆回响》· 五个结局 · 一周目可完成全部主线推演</span>
        <span>首次轻点后响起配乐 · 48 句角色原声 · 55 个音频文件</span>
      </footer>
    </div>
  );
}
