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
    //
    // const tl2 = gsap.timeline({
    //   scrollTrigger: {
    //     trigger: "#evermem",
    //     start: 'top top',
    //     end: 'bottom 10%',
    //     // toggleActions: 'play pause reverse pause',
    //     pin: true,
    //     scrub: true,
    //     // markers: true,
    //   },
    // });
    // tl2.from('#evermem .canvas-el', {
    //   opacity: 0,
    //   duration: 1,
    //   ease: 'none',
    // });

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
    // EverMemIntroSection 动画
    const badgeSelector = "#EverMemIntroSection .inline-block span";
    const titleSelector = "#EverMemIntroSection h1";
    const descSelector = "#EverMemIntroSection p";
    const featuresSelector = "#EverMemIntroSection .space-y-6 > div";
    const useCaseTitleSelector = "#EverMemIntroSection h3.text-2xl";
    const useCaseCardSelector = "#EverMemIntroSection .grid.grid-cols-3 > div";

    // 文本拆分（字符/行）
    const introTitleSplit = SplitText.create(titleSelector, { type: "chars" });
    const introDescSplit = SplitText.create(descSelector, { type: "lines" });

    // 动画时间线（与滚动联动）
    timeline1
      .from(badgeSelector, {
        opacity: 0,
        y: -20,
        duration: 1,
        ease: "power2.out",
      }, 0)
      .from(introTitleSplit.chars, {
        opacity: 0,
        y: 80,
        duration: 2,
        ease: "expo.out",
        stagger: 0.02,
      }, 0.2)
      .from(introDescSplit.lines, {
        opacity: 0,
        y: 40,
        duration: 1.2,
        ease: "power2.out",
        stagger: 0.1,
      }, 0.7)
      .from(featuresSelector, {
        opacity: 0,
        x: -60,
        duration: 1.2,
        ease: "power2.out",
        stagger: 0.15,
      }, 1.0)
      .from(useCaseTitleSelector, {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: "power2.out",
      }, 0.6)
      .from(useCaseCardSelector, {
        opacity: 0,
        y: 40,
        duration: 1.2,
        ease: "power2.out",
        stagger: 0.1,
      }, 0.9)

    const timeline2 = gsap.timeline({
      scrollTrigger: {
        trigger: '#SemanticComparisonSection',
        start: 'top top',
        end: 'bottom 10%',
        // toggleActions: 'play pause reverse pause',
        pin: true,
        scrub: true,
        // markers: true,
      },
    });
    // SemanticComparisonSection 动画
    const scTitleSelector = "#SemanticComparisonSection .text-center h2";
    const scSubtitleSelector = "#SemanticComparisonSection .text-center p";
    const scArrowSelector = "#SemanticComparisonSection .grid > .absolute";
    const scLeftCardSelector = "#SemanticComparisonSection .grid > div:nth-child(2)";
    const scRightCardSelector = "#SemanticComparisonSection .grid > div:nth-child(3)";

    // 左/右卡片内元素
    const scLeftHeader = `${scLeftCardSelector} .flex.items-center`;
    const scLeftDescLines = `${scLeftCardSelector} .space-y-6 p`;
    const scLeftBullets = `${scLeftCardSelector} .space-y-4 > div`;
    const scLeftCodeTitle = `${scLeftCardSelector} .bg-black .text-xs`;
    const scLeftCodeLines = `${scLeftCardSelector} .font-mono > div`;

    const scRightHeader = `${scRightCardSelector} .flex.items-center`;
    const scRightDescLines = `${scRightCardSelector} .space-y-6 p`;
    const scRightBullets = `${scRightCardSelector} .space-y-4 > div`;
    const scRightCodeTitle = `${scRightCardSelector} .bg-black .text-xs`;
    const scRightCodeLines = `${scRightCardSelector} .font-mono > div`;

    // 文本拆分（标题字符/副标题行）
    const scTitleSplit = SplitText.create(scTitleSelector, { type: "chars" });
    const scSubtitleSplit = SplitText.create(scSubtitleSelector, { type: "lines" });

    timeline2
      // 顶部标题/副标题
      .from(scTitleSplit.chars, {
        opacity: 0,
        y: 60,
        duration: 1.6,
        ease: "expo.out",
        stagger: 0.02,
      }, 0)
      .from(scSubtitleSplit.lines, {
        opacity: 0,
        y: 30,
        duration: 1.2,
        ease: "power2.out",
        stagger: 0.1,
      }, 0.2)
      // 左右卡片对向进入 + 中间箭头标识
      .from(scLeftCardSelector, {
        opacity: 0,
        x: -150,
        skewX: 8,
        duration: 1.6,
        ease: "expo.out",
      }, 0.3)
      .from(scRightCardSelector, {
        opacity: 0,
        x: 150,
        skewX: -8,
        duration: 1.6,
        ease: "expo.out",
      }, 0.35)
      .from(scArrowSelector, {
        opacity: 0,
        scale: 0,
        rotate: 90,
        duration: 1.2,
        ease: "back.out(1.7)",
      }, 0.5)
      // 左卡片细节
      .from(scLeftHeader, {
        opacity: 0,
        y: -20,
        duration: 0.8,
        ease: "power2.out",
      }, 0.6)
      .from(scLeftDescLines, {
        opacity: 0,
        y: 20,
        duration: 1,
        ease: "power2.out",
        stagger: 0.08,
      }, 0.7)
      .from(scLeftBullets, {
        opacity: 0,
        x: -20,
        duration: 0.8,
        ease: "power2.out",
        stagger: 0.1,
      }, 0.9)
      .from(scLeftCodeTitle, {
        opacity: 0,
        y: 10,
        duration: 0.6,
        ease: "power2.out",
      }, 1.0)
      .from(scLeftCodeLines, {
        opacity: 0,
        x: -10,
        duration: 0.8,
        ease: "power2.out",
        stagger: 0.06,
      }, 1.05)
      // 右卡片细节
      .from(scRightHeader, {
        opacity: 0,
        y: -20,
        duration: 0.8,
        ease: "power2.out",
      }, 0.6)
      .from(scRightDescLines, {
        opacity: 0,
        y: 20,
        duration: 1,
        ease: "power2.out",
        stagger: 0.08,
      }, 0.75)
      .from(scRightBullets, {
        opacity: 0,
        x: 20,
        duration: 0.8,
        ease: "power2.out",
        stagger: 0.1,
      }, 0.9)
      .from(scRightCodeTitle, {
        opacity: 0,
        y: 10,
        duration: 0.6,
        ease: "power2.out",
      }, 1.0)
      .from(scRightCodeLines, {
        opacity: 0,
        x: 10,
        duration: 0.8,
        ease: "power2.out",
        stagger: 0.06,
      }, 1.05)

    const timeline3 = gsap.timeline({
      scrollTrigger: {
        trigger: '#AdaptiveAlgorithmSection',
        start: 'top top',
        end: 'bottom 10%',
        // toggleActions: 'play pause reverse pause',
        pin: true,
        scrub: true,
        // markers: true,
      },
    });
    // AdaptiveAlgorithmSection 动画
    const aaTitleSelector = "#AdaptiveAlgorithmSection .text-center h2";
    const aaSubtitleSelector = "#AdaptiveAlgorithmSection .text-center p";
    const aaArrowSelector = "#AdaptiveAlgorithmSection .grid > .absolute";
    const aaLeftCardSelector = "#AdaptiveAlgorithmSection .grid > div:nth-child(2)";
    const aaRightCardSelector = "#AdaptiveAlgorithmSection .grid > div:nth-child(3)";

    // 左/右卡片内元素
    const aaLeftHeader = `${aaLeftCardSelector} .flex.items-center`;
    const aaLeftDescLines = `${aaLeftCardSelector} .space-y-6.mb-8 p`;
    const aaLeftBulletItems = `${aaLeftCardSelector} .bg-black .space-y-6 > div`;

    const aaRightHeader = `${aaRightCardSelector} .flex.items-center`;
    const aaRightHeaderIcon = `${aaRightHeader} svg`;
    const aaRightDescLines = `${aaRightCardSelector} .space-y-6.mb-8 p`;
    const aaRightBulletItems = `${aaRightCardSelector} .bg-black .space-y-6 > div`;

    // 文本拆分（标题字符/副标题行）
    const aaTitleSplit = SplitText.create(aaTitleSelector, { type: "chars" });
    const aaSubtitleSplit = SplitText.create(aaSubtitleSelector, { type: "lines" });

    timeline3
      // 顶部标题/副标题
      .from(aaTitleSplit.chars, {
        opacity: 0,
        y: 60,
        duration: 1.6,
        ease: "expo.out",
        stagger: 0.02,
      }, 0)
      .from(aaSubtitleSplit.lines, {
        opacity: 0,
        y: 30,
        duration: 1.2,
        ease: "power2.out",
        stagger: 0.08,
      }, 0.2)
      // 卡片对向进入 + 箭头徽章
      .from(aaLeftCardSelector, {
        opacity: 0,
        x: -160,
        skewX: 10,
        duration: 1.6,
        ease: "expo.out",
      }, 0.35)
      .from(aaRightCardSelector, {
        opacity: 0,
        x: 160,
        skewX: -10,
        duration: 1.6,
        ease: "expo.out",
      }, 0.4)
      .from(aaArrowSelector, {
        opacity: 0,
        scale: 0,
        rotate: -90,
        duration: 1.2,
        ease: "back.out(1.7)",
      }, 0.55)
      // 左卡片细节
      .from(aaLeftHeader, {
        opacity: 0,
        y: -16,
        duration: 0.8,
        ease: "power2.out",
      }, 0.6)
      .from(aaLeftDescLines, {
        opacity: 0,
        y: 18,
        duration: 1,
        ease: "power2.out",
        stagger: 0.08,
      }, 0.7)
      .from(aaLeftBulletItems, {
        opacity: 0,
        x: -24,
        duration: 0.9,
        ease: "power2.out",
        stagger: 0.12,
      }, 0.9)
      // 右卡片细节
      .from(aaRightHeader, {
        opacity: 0,
        y: -16,
        duration: 0.8,
        ease: "power2.out",
      }, 0.6)
      .from(aaRightDescLines, {
        opacity: 0,
        y: 18,
        duration: 1,
        ease: "power2.out",
        stagger: 0.08,
      }, 0.75)
      .from(aaRightBulletItems, {
        opacity: 0,
        x: 24,
        duration: 0.9,
        ease: "power2.out",
        stagger: 0.12,
      }, 0.95)
      // 右卡片强化高光（强调“增强”）
      .fromTo(aaRightCardSelector,
        { boxShadow: "0 0 0 0 rgba(147,197,253,0)" },
        { boxShadow: "0 0 32px 0 rgba(147,197,253,0.18)", duration: 1, ease: "power1.out" },
        1.0
      )
      .from(aaRightHeaderIcon, {
        rotate: 180,
        scale: 0.8,
        transformOrigin: "center",
        duration: 0.8,
        ease: "back.out(1.7)",
      }, 0.9)

    const timeline4 = gsap.timeline({
      scrollTrigger: {
        trigger: '#GraphEnhancementSection',
        start: 'top top',
        end: 'bottom 10%',
        // toggleActions: 'play pause reverse pause',
        pin: true,
        scrub: true,
        // markers: true,
      },
    });
    // GraphEnhancementSection 动画
    const geTitleSelector = "#GraphEnhancementSection .mb-6 h2";
    const geCardsSelector = "#GraphEnhancementSection .space-y-8 > div";

    // 四个信息卡片
    const geCard1 = `${geCardsSelector}:nth-child(1)`;
    const geCard2 = `${geCardsSelector}:nth-child(2)`;
    const geCard3 = `${geCardsSelector}:nth-child(3)`;
    const geCard4 = `${geCardsSelector}:nth-child(4)`;

    // 每张卡片的内部元素（图标容器 / 图标 / 标题 / 段落）
    const gIconWrap = (card) => `${card} .flex.items-start > div:first-child`;
    const gIconSvg = (card) => `${gIconWrap(card)} svg`;
    const gHeader = (card) => `${card} h3`;
    const gParas = (card) => `${card} p`;

    // 标题字符拆分
    const geTitleSplit = SplitText.create(geTitleSelector, { type: "chars" });

    timeline4
      // 主标题入场
      .from(geTitleSplit.chars, {
        opacity: 0,
        y: 60,
        duration: 1.4,
        ease: "expo.out",
        stagger: 0.02,
      }, 0)
      // 第一张卡（从左侧卷入 + 轻微俯仰）
      .from(geCard1, {
        opacity: 0,
        x: -140,
        rotateX: -8,
        transformPerspective: 800,
        transformOrigin: "center top",
        duration: 1.1,
        ease: "expo.out",
      }, 0.2)
      .from(gIconWrap(geCard1), {
        scale: 0,
        rotate: -30,
        duration: 0.8,
        ease: "back.out(1.7)",
      }, "<0.05")
      .from(gIconSvg(geCard1), {
        rotate: -90,
        duration: 0.7,
        ease: "back.out(1.7)",
      }, "<")
      .from(gHeader(geCard1), {
        opacity: 0,
        y: 16,
        duration: 0.7,
        ease: "power2.out",
      }, "<0.05")
      .from(gParas(geCard1), {
        opacity: 0,
        y: 18,
        duration: 0.9,
        ease: "power2.out",
        stagger: 0.08,
      }, "<0.05")
      .fromTo(geCard1,
        { boxShadow: "0 0 0 0 rgba(147,197,253,0)" },
        { boxShadow: "0 0 20px 0 rgba(147,197,253,0.12)", duration: 0.8, ease: "power1.out" },
        ">-0.2"
      )
      // 第二张卡（从右侧卷入）
      .from(geCard2, {
        opacity: 0,
        x: 140,
        rotateX: 8,
        transformPerspective: 800,
        transformOrigin: "center top",
        duration: 1.1,
        ease: "expo.out",
      }, ">-0.2")
      .from(gIconWrap(geCard2), {
        scale: 0,
        rotate: 30,
        duration: 0.8,
        ease: "back.out(1.7)",
      }, "<0.05")
      .from(gIconSvg(geCard2), {
        rotate: 90,
        duration: 0.7,
        ease: "back.out(1.7)",
      }, "<")
      .from(gHeader(geCard2), {
        opacity: 0,
        y: 16,
        duration: 0.7,
        ease: "power2.out",
      }, "<0.05")
      .from(gParas(geCard2), {
        opacity: 0,
        y: 18,
        duration: 0.9,
        ease: "power2.out",
        stagger: 0.08,
      }, "<0.05")
      .fromTo(geCard2,
        { boxShadow: "0 0 0 0 rgba(147,197,253,0)" },
        { boxShadow: "0 0 20px 0 rgba(147,197,253,0.12)", duration: 0.8, ease: "power1.out" },
        ">-0.2"
      )
      // 第三张卡（从左侧卷入）
      .from(geCard3, {
        opacity: 0,
        x: -140,
        rotateX: -8,
        transformPerspective: 800,
        transformOrigin: "center top",
        duration: 1.1,
        ease: "expo.out",
      }, ">-0.2")
      .from(gIconWrap(geCard3), {
        scale: 0,
        rotate: -30,
        duration: 0.8,
        ease: "back.out(1.7)",
      }, "<0.05")
      .from(gIconSvg(geCard3), {
        rotate: -90,
        duration: 0.7,
        ease: "back.out(1.7)",
      }, "<")
      .from(gHeader(geCard3), {
        opacity: 0,
        y: 16,
        duration: 0.7,
        ease: "power2.out",
      }, "<0.05")
      .from(gParas(geCard3), {
        opacity: 0,
        y: 18,
        duration: 0.9,
        ease: "power2.out",
        stagger: 0.08,
      }, "<0.05")
      .fromTo(geCard3,
        { boxShadow: "0 0 0 0 rgba(147,197,253,0)" },
        { boxShadow: "0 0 20px 0 rgba(147,197,253,0.12)", duration: 0.8, ease: "power1.out" },
        ">-0.2"
      )
      // 第四张卡（从右侧卷入）
      .from(geCard4, {
        opacity: 0,
        x: 140,
        rotateX: 8,
        transformPerspective: 800,
        transformOrigin: "center top",
        duration: 1.1,
        ease: "expo.out",
      }, ">-0.2")
      .from(gIconWrap(geCard4), {
        scale: 0,
        rotate: 30,
        duration: 0.8,
        ease: "back.out(1.7)",
      }, "<0.05")
      .from(gIconSvg(geCard4), {
        rotate: 90,
        duration: 0.7,
        ease: "back.out(1.7)",
      }, "<")
      .from(gHeader(geCard4), {
        opacity: 0,
        y: 16,
        duration: 0.7,
        ease: "power2.out",
      }, "<0.05")
      .from(gParas(geCard4), {
        opacity: 0,
        y: 18,
        duration: 0.9,
        ease: "power2.out",
        stagger: 0.08,
      }, "<0.05")
      .fromTo(geCard4,
        { boxShadow: "0 0 0 0 rgba(147,197,253,0)" },
        { boxShadow: "0 0 24px 0 rgba(147,197,253,0.16)", duration: 0.9, ease: "power1.out" },
        ">-0.2"
      )

    const timeline5 = gsap.timeline({
      scrollTrigger: {
        trigger: '#MemoryDetailsSection',
        start: 'top top',
        end: 'bottom 10%',
        // toggleActions: 'play pause reverse pause',
        pin: true,
        scrub: true,
        // markers: true,
      },
    });
    // MemoryDetailsSection 动画
    const mdTitleSelector = "#MemoryDetailsSection .mb-16 h2";
    const mdCardSelector = "#MemoryDetailsSection .mb-16 > div";
    const mdCloseBtnSelector = `${mdCardSelector} > button`;

    const mdInfoGrid = `${mdCardSelector} .grid.mb-12`;
    const mdInfoHeaders = `${mdInfoGrid} h3`;
    const mdNameValue = `${mdInfoGrid} > div:nth-child(1) p`;
    const mdTypeValue = `${mdInfoGrid} > div:nth-child(2) span`;
    const mdImpValue = `${mdInfoGrid} > div:nth-child(3) p`;

    const mdConnSection = `${mdCardSelector} > div:last-child`;
    const mdConnHeader = `${mdConnSection} h3`;
    const mdConnList = `${mdConnSection} .grid`;
    const mdConnItems = `${mdConnList} > div`;
    const mdConnItemOdd = `${mdConnItems}:nth-child(odd)`;
    const mdConnItemEven = `${mdConnItems}:nth-child(even)`;

    const mdBottomDesc = "#MemoryDetailsSection .text-center p";

    // 文本拆分（标题字符 / 底部说明行）
    const mdTitleSplit = SplitText.create(mdTitleSelector, { type: "chars" });
    const mdBottomDescSplit = SplitText.create(mdBottomDesc, { type: "lines" });

    timeline5
      // 标题入场
      .from(mdTitleSplit.chars, {
        opacity: 0,
        y: 60,
        duration: 1.4,
        ease: "expo.out",
        stagger: 0.02,
      }, 0)
      // 卡片整体入场
      .from(mdCardSelector, {
        opacity: 0,
        y: 60,
        scale: 0.96,
        duration: 1.2,
        ease: "expo.out",
      }, 0.15)
      // 关闭按钮弹入
      .from(mdCloseBtnSelector, {
        scale: 0,
        rotate: 180,
        transformOrigin: "center",
        duration: 0.6,
        ease: "back.out(1.7)",
      }, 0.35)
      // 基本信息标题与值
      .from(mdInfoHeaders, {
        opacity: 0,
        y: -12,
        duration: 0.6,
        ease: "power2.out",
        stagger: 0.06,
      }, 0.45)
      .from([mdNameValue, mdTypeValue, mdImpValue], {
        opacity: 0,
        y: 14,
        duration: 0.8,
        ease: "power2.out",
        stagger: 0.08,
      }, 0.55)
      // 关联关系标题与列表
      .from(mdConnHeader, {
        opacity: 0,
        y: 16,
        duration: 0.8,
        ease: "power2.out",
      }, 0.7)
      .from(mdConnItemOdd, {
        opacity: 0,
        x: -28,
        duration: 0.9,
        ease: "power2.out",
        stagger: 0.06,
      }, 0.8)
      .from(mdConnItemEven, {
        opacity: 0,
        x: 28,
        duration: 0.9,
        ease: "power2.out",
        stagger: 0.06,
      }, "<0.05")
      // 卡片高光脉冲
      .fromTo(mdCardSelector,
        { boxShadow: "0 0 0 0 rgba(147,197,253,0)" },
        { boxShadow: "0 0 24px 0 rgba(147,197,253,0.12)", duration: 0.8, ease: "power1.out" },
        ">-0.2"
      )
      // 底部说明
      .from(mdBottomDescSplit.lines, {
        opacity: 0,
        y: 14,
        duration: 0.8,
        ease: "power2.out",
        stagger: 0.06,
      }, 0.95)

    const timeline6 = gsap.timeline({
      scrollTrigger: {
        trigger: '#ComplianceRiskControlSection',
        start: 'top top',
        end: 'bottom 10%',
        // toggleActions: 'play pause reverse pause',
        pin: true,
        scrub: true,
        // markers: true,
      },
    });
    // ComplianceRiskControlSection 动画
    const crcTitleSelector = "#ComplianceRiskControlSection .mb-12 h2";

    const crcLeftCard1 = '.left-card-1';
    const crcLeftCard2 = '.left-card-2';
    const crcLeftCard3 = '.left-card-3';

    const crcRightAction1 = '.right-card-1';
    const crcRightAction2 = '.right-card-2';
    const crcRightAction3 = '.right-card-3';
    const crcRightAction4 = '.right-card-4';

    // 左侧卡片内部元素
    const crcLeftIconWrap = (card) => `${card} .flex.items-start > div:first-child`;
    const crcLeftIcon = (card) => `${crcLeftIconWrap(card)} svg`;
    const crcLeftHeader = (card) => `${card} h3`;
    const crcLeftDesc = (card) => `${card} p`;

    // 右侧操作内部元素
    const crcRightIconWrap = (item) => `${item} .flex.items-center > div:first-child`;
    const crcRightIcon = (item) => `${crcRightIconWrap(item)} svg`;
    const crcRightLabel = (item) => `${item} p`;

    // 标题字符拆分
    const crcTitleSplit = SplitText.create(crcTitleSelector, { type: "chars" });

    timeline6
      // 顶部标题
      .from(crcTitleSplit.chars, {
        opacity: 0,
        y: 60,
        duration: 1.4,
        ease: "expo.out",
        stagger: 0.02,
      }, 0)
      // 左侧功能卡片 1
      .from(crcLeftCard1, {
        opacity: 0,
        x: -150,
        rotateX: -8,
        transformPerspective: 800,
        transformOrigin: "left top",
        duration: 1.1,
        ease: "expo.out",
      }, 0.2)
      .from(crcLeftIconWrap(crcLeftCard1), {
        scale: 0,
        rotate: -30,
        duration: 0.8,
        ease: "back.out(1.7)",
      }, "<0.05")
      .from(crcLeftIcon(crcLeftCard1), {
        rotate: -90,
        duration: 0.7,
        ease: "back.out(1.7)",
      }, "<")
      .from(crcLeftHeader(crcLeftCard1), {
        opacity: 0,
        y: 14,
        duration: 0.7,
        ease: "power2.out",
      }, "<0.05")
      .from(crcLeftDesc(crcLeftCard1), {
        opacity: 0,
        y: 16,
        duration: 0.9,
        ease: "power2.out",
      }, "<0.05")
      .fromTo(crcLeftCard1,
        { boxShadow: "0 0 0 0 rgba(147,197,253,0)" },
        { boxShadow: "0 0 22px 0 rgba(147,197,253,0.12)", duration: 0.8, ease: "power1.out" },
        ">-0.2"
      )
      // 左侧功能卡片 2
      .from(crcLeftCard2, {
        opacity: 0,
        x: -140,
        rotateX: -6,
        transformPerspective: 800,
        transformOrigin: "left top",
        duration: 1.1,
        ease: "expo.out",
      }, ">-0.2")
      .from(crcLeftIconWrap(crcLeftCard2), {
        scale: 0,
        rotate: -20,
        duration: 0.8,
        ease: "back.out(1.7)",
      }, "<0.05")
      .from(crcLeftHeader(crcLeftCard2), {
        opacity: 0,
        y: 14,
        duration: 0.7,
        ease: "power2.out",
      }, "<0.05")
      .from(crcLeftDesc(crcLeftCard2), {
        opacity: 0,
        y: 16,
        duration: 0.9,
        ease: "power2.out",
      }, "<0.05")
      .fromTo(crcLeftCard2,
        { boxShadow: "0 0 0 0 rgba(147,197,253,0)" },
        { boxShadow: "0 0 22px 0 rgba(147,197,253,0.12)", duration: 0.8, ease: "power1.out" },
        ">-0.2"
      )
      // 左侧功能卡片 3
      .from(crcLeftCard3, {
        opacity: 0,
        x: -140,
        rotateX: -6,
        transformPerspective: 800,
        transformOrigin: "left top",
        duration: 1.1,
        ease: "expo.out",
      }, ">-0.2")
      .from(crcLeftIconWrap(crcLeftCard3), {
        scale: 0,
        rotate: -20,
        duration: 0.8,
        ease: "back.out(1.7)",
      }, "<0.05")
      .from(crcLeftHeader(crcLeftCard3), {
        opacity: 0,
        y: 14,
        duration: 0.7,
        ease: "power2.out",
      }, "<0.05")
      .from(crcLeftDesc(crcLeftCard3), {
        opacity: 0,
        y: 16,
        duration: 0.9,
        ease: "power2.out",
      }, "<0.05")
      .fromTo(crcLeftCard3,
        { boxShadow: "0 0 0 0 rgba(147,197,253,0)" },
        { boxShadow: "0 0 24px 0 rgba(147,197,253,0.16)", duration: 0.9, ease: "power1.out" },
        ">-0.2"
      )
      // 右侧合规操作 1
      .from(crcRightAction1, {
        opacity: 0,
        x: 160,
        rotateY: 10,
        transformPerspective: 900,
        transformOrigin: "right center",
        duration: 1.1,
        ease: "expo.out",
      }, 0.25)
      .from(crcRightIconWrap(crcRightAction1), {
        scale: 0,
        rotate: 45,
        duration: 0.7,
        ease: "back.out(1.7)",
      }, "<0.05")
      .from(crcRightIcon(crcRightAction1), {
        rotate: 180,
        duration: 0.7,
        ease: "back.out(1.7)",
      }, "<")
      .from(crcRightLabel(crcRightAction1), {
        opacity: 0,
        y: 12,
        duration: 0.6,
        ease: "power2.out",
      }, "<0.05")
      .fromTo(crcRightAction1,
        { boxShadow: "0 0 0 0 rgba(147,197,253,0)" },
        { boxShadow: "0 0 20px 0 rgba(147,197,253,0.12)", duration: 0.8, ease: "power1.out" },
        ">-0.2"
      )
      // 右侧合规操作 2
      .from(crcRightAction2, {
        opacity: 0,
        x: 160,
        rotateY: 8,
        transformPerspective: 900,
        transformOrigin: "right center",
        duration: 1.0,
        ease: "expo.out",
      }, ">-0.2")
      .from(crcRightIconWrap(crcRightAction2), {
        scale: 0,
        rotate: 45,
        duration: 0.7,
        ease: "back.out(1.7)",
      }, "<0.05")
      .from(crcRightLabel(crcRightAction2), {
        opacity: 0,
        y: 12,
        duration: 0.6,
        ease: "power2.out",
      }, "<0.05")
      // 右侧合规操作 3
      .from(crcRightAction3, {
        opacity: 0,
        x: 160,
        rotateY: 8,
        transformPerspective: 900,
        transformOrigin: "right center",
        duration: 1.0,
        ease: "expo.out",
      }, ">-0.2")
      .from(crcRightIconWrap(crcRightAction3), {
        scale: 0,
        rotate: 45,
        duration: 0.7,
        ease: "back.out(1.7)",
      }, "<0.05")
      .from(crcRightLabel(crcRightAction3), {
        opacity: 0,
        y: 12,
        duration: 0.6,
        ease: "power2.out",
      }, "<0.05")
      // 右侧合规操作 4
      .from(crcRightAction4, {
        opacity: 0,
        x: 160,
        rotateY: 8,
        transformPerspective: 900,
        transformOrigin: "right center",
        duration: 1.0,
        ease: "expo.out",
      }, ">-0.2")
      .from(crcRightIconWrap(crcRightAction4), {
        scale: 0,
        rotate: 45,
        duration: 0.7,
        ease: "back.out(1.7)",
      }, "<0.05")
      .from(crcRightLabel(crcRightAction4), {
        opacity: 0,
        y: 12,
        duration: 0.6,
        ease: "power2.out",
      }, "<0.05");


    const timeline7 = gsap.timeline({
      scrollTrigger: {
        trigger: '#KnowledgeGraphSection',
        start: 'top top',
        end: 'bottom 10%',
        // toggleActions: 'play pause reverse pause',
        pin: true,
        scrub: true,
        // markers: true,
      },
    });
    timeline7.from('#KnowledgeGraphSection .title', {
      opacity: 0,
      duration: 1.5,
      ease: "power2.out"
    }).from('#KnowledgeGraphSection .desc', {
      opacity: 0,
      duration: 1.5,
      ease: "power2.out"
    }).from('#KnowledgeGraphSection .graph-main-con', {
      x: '-100%',
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: "power2.out"
    }).from('#KnowledgeGraphSection .graph-rightpanel', {
      x: '100%',
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: "power2.out"
    }, '<').from('#KnowledgeGraphSection .graph-row-line', {
      xPercent: '100%',
      opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: "power2.out"
    })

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
        <ComplianceRiskControlSection />
        <KnowledgeGraphSection />
      </div>
    </main>
  )
}

export default EverMem
