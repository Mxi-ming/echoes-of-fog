import { useEffect, useState } from "react";
import { TitleScene } from "../art/TitleScene";
import { audio } from "../game/audio";
import { useGame } from "../game/store";
import { IconArrowRight, IconBack, IconEye, IconEvidence, IconRadio } from "./Icons";

const SLIDES = [
  {
    no: "一",
    kicker: "雨落之前",
    title: "旧馆还有六个小时",
    text: "南江大学钟楼旧馆，明早九点拆除。雨从傍晚下到现在，像有人把整座楼按进了水里。",
    glyph: <IconEye size={42} />,
  },
  {
    no: "二",
    kicker: "你的来处",
    title: "一封没有邮戳的信",
    text: "你是校报记者，今晚和摄影社的张明一起来拍几张最后的照片。他先进了楼；你刚走到侧门，铁门上却压着一只信封，落款只有一个名字：林晚。",
    glyph: <IconEvidence size={42} />,
  },
  {
    no: "三",
    kicker: "信里的东西",
    title: "“替我再看看三楼。”",
    text: "信里只有这一句话。还有一张 1999 年的借阅卡，和一把刻着“值班”的铜钥匙。",
    glyph: <IconRadio size={42} />,
  },
  {
    no: "四",
    kicker: "旧钟的规矩",
    title: "找，拼，把纸放在一起看",
    text: "旧馆的钟停在九点半。雨夜里上三楼，会多出一扇门；从里面出来的人，会少一段记忆。别只听——去找，去拼，把两张纸按在一起看。",
    glyph: <IconEye size={42} />,
  },
];

export function IntroOverlay() {
  const [index, setIndex] = useState(0);
  const finish = useGame((s) => s.finishIntro);
  const slide = SLIDES[index];

  useEffect(() => {
    setIndex(0);
  }, []);

  function next() {
    audio.ui("page");
    if (index >= SLIDES.length - 1) finish();
    else setIndex(index + 1);
  }

  return (
    <div className="intro-layer" role="dialog" aria-modal="true" aria-label="序页">
      <div className="intro-bg" aria-hidden="true">
        <TitleScene />
        <div className="intro-bg-shade" />
      </div>
      <button className="intro-skip text-btn" onClick={finish}>
        跳过序页 <IconArrowRight size={16} />
      </button>
      <div className="intro-book">
        <div className="intro-left">
          <span className="intro-no">{slide.no}</span>
          <span className="intro-glyph" aria-hidden="true">{slide.glyph}</span>
          <span className="intro-rule" aria-hidden="true" />
          <span className="intro-kicker">{slide.kicker}</span>
        </div>
        <div className="intro-right">
          <span className="intro-step">{index + 1} / {SLIDES.length}</span>
          <h2 className="intro-title">{slide.title}</h2>
          <p className="intro-text">{slide.text}</p>
          <div className="intro-foot">
            <div className="intro-dots" aria-hidden="true">
              {SLIDES.map((_, i) => (
                <span key={i} className={i === index ? "is-on" : ""} />
              ))}
            </div>
            <div className="intro-actions">
              {index > 0 ? (
                <button
                  className="btn btn-ghost"
                  onClick={() => {
                    audio.ui("page");
                    setIndex(index - 1);
                  }}
                >
                  <IconBack size={17} /> 上一页
                </button>
              ) : null}
              <button className="btn btn-primary" onClick={next} autoFocus>
                {index === SLIDES.length - 1 ? "推开侧门" : "翻到下一页"}
                <IconArrowRight size={17} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
