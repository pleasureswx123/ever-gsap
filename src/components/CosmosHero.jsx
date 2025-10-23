import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";
import { useRef, useState, useEffect } from "react";
import ScrollIndicator from "./ScrollIndicator";

import ScrambledText from './ScrambledText';
// import SplashCursor from './SplashCursor'
import FaultyTerminal from './FaultyTerminal';


const CosmosHero = () => {
  const dynamicWordRef = useRef();

  // 动态词语列表 - 模仿 cosmos.so 的风格
  const dynamicWords = [
    "对话引擎",
    "EverCall DialogEngine"
  ];

  const [currentWordIndex, setCurrentWordIndex] = useState(0);

  // 处理动态词语轮换
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % dynamicWords.length);
    }, 3000); // 每3秒切换一次

    return () => clearInterval(interval);
  }, []);

  useGSAP(() => {
    // 主标题动画
    const titleSplit = new SplitText(".cosmos-title", {
      type: "chars, words",
    });

    titleSplit.chars.forEach((char) => char.classList.add("text-gradient"));

    gsap.from(titleSplit.chars, {
      yPercent: 100,
      opacity: 0,
      duration: 1.2,
      ease: "expo.out",
      stagger: 0.04,
    });

    // 副标题动画
    const subtitleSplit = new SplitText(".cosmos-subtitle", {
      type: "lines",
    });

    gsap.from(subtitleSplit.lines, {
      opacity: 0,
      yPercent: 20,
      duration: 1.2,
      ease: "expo.out",
      stagger: 0.1,
      delay: 0.6,
    });



    // 动态词语淡入淡出动画
    gsap.fromTo(
      ".cosmos-dynamic-word",
      {
        opacity: 0,
        yPercent: 20,
      },
      {
        opacity: 1,
        yPercent: 0,
        duration: 0.8,
        ease: "power2.inOut",
      }
    );
  }, [currentWordIndex]);

  return (
    <>
      <div id="evercall" className="w-full h-dvh overflow-hidden">
        <div className="relative w-full h-full flex items-center">
          <div className="absolute inset-0 z-[1]">
            <FaultyTerminal
              scale={3}
              gridMul={[2, 1]}
              digitSize={2.2}
              timeScale={1}
              pause={false}
              scanlineIntensity={1}
              glitchAmount={1}
              flickerAmount={1}
              noiseAmp={1}
              chromaticAberration={0}
              dither={0}
              curvature={0}
              tint="#ffffff"
              mouseReact={false}
              mouseStrength={0.5}
              pageLoadAnimation={false}
              brightness={0.2}
            />
          </div>
          <div className="relative z-[2] w-full max-w-7xl mx-auto flex flex-col items-center justify-center">

            <div className="cosmos-hr-el hidden left-0 right-0 absolute w-0 h-0"></div>
            {/* 主容器 */}
            <div
              className="relative z-10 container mx-auto px-5 flex flex-col items-center justify-center min-h-dvh text-center">
              {/* 主标题 */}
              <div className="mb-6 md:mb-8">
                <h1 className="cosmos-title text-5xl md:text-7xl lg:text-8xl font-modern-negra leading-tight">
                  A dialog engine for evercall
                </h1>
              </div>

              {/* 动态词语 */}
              <div className="mb-8 md:mb-16 h-16 md:h-24 flex items-center justify-center">
                <div
                  ref={dynamicWordRef}
                  className="cosmos-dynamic-word text-5xl md:text-7xl lg:text-8xl font-modern-negra text-yellow"
                  key={currentWordIndex}
                >
                  {dynamicWords[currentWordIndex]}
                </div>
              </div>

              {/* 副标题 */}
              <div className="max-w-2xl mb-6 md:mb-10">
                <p className="cosmos-subtitle text-lg md:text-xl lg:text-2xl text-gray-300 leading-relaxed">
                  {/*EverAI integrates principles of linguistics and psychology to provide intelligent dialogue and long-term memory capabilities for LLM applications. It transforms AI from a mere tool into a genuine emotional companion while reducing Token costs by 80%.*/}
                </p>
                <ScrambledText
                  className="scrambled-text-demo w-full max-w-full p-0 !m-0"
                  radius={100}
                  duration={1.2}
                  speed={0.5}
                  scrambleChars=".:"
                  style={{
                    fontSize: "1.2rem",
                    lineHeight: "1.5",
                    color: "#fff",
                    textAlign: "center",
                  }}
                >EverAI integrates principles of linguistics and psychology to provide intelligent dialogue and
                  long-term
                  memory capabilities for LLM applications. It transforms AI from a mere tool into a genuine emotional
                  companion while reducing Token costs by 80%.
                </ScrambledText>
              </div>
            </div>

            {/* 滚动提示 */}
            <ScrollIndicator text="Scroll to explore" delay={2}/>
          </div>
        </div>
      </div>
    </>
  );
};
export default CosmosHero;
