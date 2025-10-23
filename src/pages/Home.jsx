import {useRef} from "react";
import {useGSAP} from "@gsap/react";
import gsap from 'gsap';
import { ScrollTrigger, SplitText } from "gsap/all";

import Hero from '../components/home/Hero.jsx'


const Home = () => {
  const containerRef = useRef();
  useGSAP((ctx) => {
    const q = gsap.utils.selector(containerRef);
    const tSplit = SplitText.create(q(".intro-title"), {type: "chars"});
    const sSplit = SplitText.create(q(".intro-subtitle"), {type: "lines"});
    // ctx.add(() => {
    //   tSplit.revert();
    //   sSplit.revert();
    // });
    gsap.timeline()
      .from(q(".intro-badge"), {opacity: 0, x: -1000, scale: 0.1, duration: 4, clearProps: "all"})
      .from(tSplit.chars, {opacity: 0, x: -500, y: -500, scale: 0.1, duration: 2, stagger: 0.03}, "<+0.4")
      .from(sSplit.lines, {opacity: 0, x: 200, y: 200, duration: 2, ease: "expo.out", stagger: 0.2}, "-=0.6")
      .from(q(".intro-stat"), {
        opacity: 0,
        yPercent: 50,
        ease: "power2.out",
        duration: 2,
        stagger: 0.02,
        clearProps: "all"
      },"-=1.5")
  }, {scope: containerRef});

  return (
    <div ref={containerRef}>
      <Hero />
    </div>
  )
}

export default Home
