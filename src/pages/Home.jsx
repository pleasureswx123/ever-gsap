import {useRef} from "react";
import {useGSAP} from "@gsap/react";
import gsap from 'gsap';
import { ScrollTrigger, SplitText } from "gsap/all";

import Hero from '../components/home/Intro.jsx'

gsap.registerPlugin(ScrollTrigger, SplitText);

const EverCall = () => {

  const containerRef = useRef();

  useGSAP(() => {
    ScrollTrigger.defaults({
      toggleActions: 'restart pause reverse pause',
      anticipatePin: 1,
      // pinSpacing: false,
    });
    // 第三部分
    // const tl3 = gsap.timeline({
    //   scrollTrigger: {
    //     trigger: '#intro',
    //     start: 'top top',
    //     end: 'bottom 10%',
    //     // toggleActions: 'play pause reverse pause',
    //     pin: true,
    //     scrub: true,
    //     // markers: true,
    //   },
    // });
    // 创建 Badge 动画
    gsap.from("#intro .intro-badge", {
      opacity: 0,
      x: 1000,
      scale: 0.1,
      duration: 2,
      // ease: "expo.in",
      // delay: 0.2,
      stagger: 0.05,
    }, 0)
    // 创建标题动画 - 字符级别
    const titleSplit = SplitText.create("#intro .intro-title", {
      type: "chars",
    })
    gsap.from(titleSplit.chars, {
      opacity: 0,
      x: -500,
      y: -500,
      scale: 0.1,
      duration: 2,
      // ease: "back.out",
      stagger: 0.03,
      delay: 0.4,
    }, 1)
    // gsap.set(".intro-subtitle", { opacity: 1 });
    const introSubtitleSplit = SplitText.create("#intro .intro-subtitle", {
      type: "lines"
    });
    gsap.from(introSubtitleSplit.lines, {
      opacity: 0,
      x: 200,
      y: 200,
      duration: 4,
      ease: "expo.out",
      stagger: 0.2
    }, 2)
    // 创建统计数据动画
    gsap.from("#intro .intro-stat", {
      opacity: 0,
      yPercent: 50,
      duration: 4,
      ease: "power2.out",
      stagger: 0.2
    }, 3)
  }, { scope: containerRef });

  return (
    <div ref={containerRef}>
      <Hero />
    </div>
  )
}

export default EverCall
