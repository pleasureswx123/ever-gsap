import gsap from 'gsap';
import { ScrollTrigger, SplitText } from "gsap/all";
import {useRef} from "react";
import {useGSAP} from "@gsap/react";

import Navbar from '../components/evermem/Navbar.jsx'
import Hero from '../components/evermem/Hero.jsx'
import { EverMemIntroSection } from '../components/evermem/evermem-intro-section.jsx';
import SemanticComparisonSection from "../components/evermem/semantic-comparison-section.jsx";
import { AdaptiveAlgorithmSection } from "../components/evermem/adaptive-algorithm-section.jsx";
import { GraphEnhancementSection } from "../components/evermem/graph-enhancement-section.jsx";
import { ComplianceRiskControlSection } from "../components/evermem/compliance-risk-control-section.jsx";
import { MemoryDetailsSection } from "../components/evermem/memory-details-section.jsx";
import KnowledgeGraphSection from "../components/evermem/knowledge-graph-section.jsx";

gsap.registerPlugin(ScrollTrigger, SplitText);

const EverMem = () => {
  const containerRef = useRef();

  useGSAP(() => {
    ScrollTrigger.defaults({
      toggleActions: 'restart pause reverse pause',
      anticipatePin: 1,
      // pinSpacing: false,
    });

    const tl2 = gsap.timeline({
      scrollTrigger: {
        trigger: "#evermem",
        start: 'top top',
        end: 'bottom 10%',
        // toggleActions: 'play pause reverse pause',
        pin: true,
        scrub: true,
        // markers: true,
      },
    });
    tl2.from('#evermem .canvas-el', {
      opacity: 0,
      duration: 1,
      ease: 'none',
    });

    const timeline1 = gsap.timeline({
      scrollTrigger: {
        trigger: '#EverMemIntroSection',
        start: 'top top',
        end: 'bottom 10%',
        // toggleActions: 'play pause reverse pause',
        pin: true,
        scrub: true,
        // markers: true,
      },
    });
    //

  }, { scope: containerRef });
  return (
    <main ref={containerRef} className="relative w-full min-h-dvh overflow-x-hidden bg-black">
      <div className="absolute h-full w-full inset-0 size-full bg-[url('/images/noise.png')]" />
      <div className="relative w-full h-full z-[2]">
        <Navbar />
        <Hero />
        <EverMemIntroSection />
        <SemanticComparisonSection />
        <AdaptiveAlgorithmSection />
        <GraphEnhancementSection />
        <MemoryDetailsSection />
        <KnowledgeGraphSection />
        <ComplianceRiskControlSection />
      </div>
    </main>
  )
}

export default EverMem
