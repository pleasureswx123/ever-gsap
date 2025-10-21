import { useGSAP } from "@gsap/react";
import gsap from "gsap";

/**
 * ScrollIndicator 组件
 * 显示一个带有动画的滚动提示
 * 
 * @param {Object} props - 组件属性
 * @param {string} props.text - 显示的文本，默认为 "Scroll to explore"
 * @param {string} props.className - 额外的 CSS 类名
 * @param {number} props.delay - 动画延迟时间（秒），默认为 2
 * @returns {JSX.Element}
 */
const ScrollIndicator = ({ 
  text = "Scroll to explore", 
  className = "",
  delay = 2 
}) => {
  useGSAP(() => {
    // 滚动提示动画
    gsap.to(".scroll-indicator", {
      y: 10,
      opacity: 0.5,
      duration: 1.5,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
      delay: delay,
    });
  }, [delay]);

  return (
    <div className={`absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 z-10 ${className}`}>
      <div className="scroll-indicator flex flex-col items-center gap-2 text-gray-400">
        <span className="text-xs md:text-sm uppercase tracking-widest">
          {text}
        </span>
        <svg
          className="w-5 h-5 md:w-6 md:h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </div>
  );
};

export default ScrollIndicator;

