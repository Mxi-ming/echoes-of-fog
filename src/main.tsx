import { createRoot } from "react-dom/client";
import { App } from "./App";
import { audio } from "./game/audio";
import { hydrateGameFromStorage, installPersistence, useGame } from "./game/store";
import "./styles/global.css";
import "./styles/atmosphere.css";
import "./styles/overlays.css";

hydrateGameFromStorage();
installPersistence();

// 单机前端的只读/调试入口：所有进度都在本机 localStorage，无服务端秘密。
// 也方便 e2e 与攻略作者检查状态；不需要的玩家可以完全忽略。
(window as unknown as { __game?: typeof useGame }).__game = useGame;
(window as unknown as { __audio?: typeof audio }).__audio = audio;

const rootEl = document.getElementById("root");
if (!rootEl) throw new Error("找不到 #root");

createRoot(rootEl).render(<App />);
