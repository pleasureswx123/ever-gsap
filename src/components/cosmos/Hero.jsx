import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';

const gridImages = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=340&h=510&fit=crop",
    aspectRatio: "2:3",
    position: { x: 10, y: 10 }
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=344&h=430&fit=crop",
    aspectRatio: "4:5",
    position: { x: 7, y: -5 }
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=344&h=430&fit=crop",
    aspectRatio: "4:5",
    position: { x: 4, y: 12 }
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=340&h=340&fit=crop",
    aspectRatio: "1:1",
    position: { x: 4, y: -8 }
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=344&h=430&fit=crop",
    aspectRatio: "4:5",
    position: { x: -2, y: -11 }
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=344&h=430&fit=crop",
    aspectRatio: "4:5",
    position: { x: -13, y: 1 },
    isHighlighted: true
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=344&h=430&fit=crop",
    aspectRatio: "4:5",
    position: { x: -24, y: -16 }
  },
  {
    id: 8,
    src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=344&h=430&fit=crop",
    aspectRatio: "4:5",
    position: { x: -18, y: 0 }
  }
];

// 动态文本数组
const dynamicTexts = [
  '语言学原理',
  '心理学原理',
  '鲜活的人设',
  '自然的节奏',
  '逐步演化的关系',
  '定制角色',
  '微调细节',
  '改表达方式'
];

// 右键菜单选项
const contextMenuItems = [
  'Open Image in New Tab',
  'Save Image As',
  'Copy Image',
  'Save To Cosmos',
  'Inspect'
];

export default function CosmosHero() {
  const containerRef = useRef(null);
  const gridRef = useRef([]);
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [isDark, setIsDark] = useState(true);

  // 动态文本循环
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTextIndex(prev => (prev + 1) % dynamicTexts.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  // 初始化 GSAP 动画
  useEffect(() => {
    const ctx = gsap.context(() => {
      // 初始设置
      gsap.set(gridRef.current, {
        opacity: 0,
        scale: 0.7,
        rotation: (i) => (Math.random() - 0.5) * 15
      });

      // 主时间线
      const tl = gsap.timeline({ delay: 0.3 });

      // 网格项目入场动画
      tl.to(gridRef.current, {
        opacity: 1,
        scale: 1,
        rotation: 0,
        duration: 1.5,
        stagger: {
          each: 0.08,
          from: 'center'
        },
        ease: "back.out"
      });

      // 浮动动画 - 为每个元素创建无限浮动效果
      gridRef.current.forEach((el, index) => {
        if (el) {
          const delay = index * 0.1;
          const duration = 4 + Math.random() * 2;
          const offsetX = Math.sin(index * 0.7) * 30;
          const offsetY = Math.cos(index * 0.5) * 25;

          gsap.to(el, {
            x: offsetX,
            y: offsetY,
            rotation: (Math.random() - 0.5) * 3,
            duration: duration,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: delay
          });
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const getImageDimensions = (ratio) => {
    switch (ratio) {
      case '2:3':
        return { w: 'w-56', h: 'h-80' };
      case '4:5':
        return { w: 'w-64', h: 'h-80' };
      case '1:1':
        return { w: 'w-64', h: 'h-64' };
      default:
        return { w: 'w-64', h: 'h-64' };
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative w-full min-h-screen overflow-hidden flex items-center justify-center transition-colors duration-500`}
    >

      {/* 浮动图片网格背景 */}
      <div className="absolute inset-0 overflow-hidden">
        {gridImages.map((image, index) => {
          const dims = getImageDimensions(image.aspectRatio);
          return (
            <motion.div
              key={image.id}
              ref={(el) => {
                if (el) gridRef.current[index] = el;
              }}
              className={`absolute ${dims.w} ${dims.h} cursor-pointer group`}
              style={{
                left: '50%',
                top: '50%',
                transform: `translate(calc(-50% + ${image.position.x}rem), calc(-50% + ${image.position.y}rem))`,
              }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="relative w-full h-full">
                {/* 图片 */}
                <img
                  src={image.src}
                  alt=""
                  loading="lazy"
                  className={`w-full h-full object-cover rounded-xl shadow-2xl transition-all duration-300 ${
                    image.isHighlighted ? 'ring-2 ring-offset-2 ring-offset-black ring-white/20' : ''
                  }`}
                />

                {/* 高亮叠加层 */}
                {image.isHighlighted && (
                  <div className="absolute inset-0 bg-black/70 rounded-xl" />
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* 主内容区域 */}
      <motion.div
        className="relative z-10 max-w-4xl px-4 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* 主标题 */}
        <motion.h1
          variants={itemVariants}
          className="text-3xl sm:text-4xl md:text-5xl tracking-tight leading-tight mb-6 font-mono transition-colors text-gradient"
        >
          <span>用 "懂语言 + 懂心理" 的技术，让 AI 数字人从 "工具" 变 "情感伙伴"</span>
        </motion.h1>

        {/* 副标题和动态文本 mono serif sans */}
        <motion.div
          variants={itemVariants}
          className="text-base sm:text-lg md:text-xl font-mono transition-colors text-gray-100"
        >
          <span>从 "工具" 到 "情感陪伴"</span>
          <AnimatePresence mode="wait">
            <motion.span
              key={currentTextIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
              className="inline-block bg-gray-900/50 mx-3 px-4 py-2 rounded-xl border transition-colors border-gray-600 text-white hover:border-gray-500 hover:bg-gray-900/50"
            >
              {dynamicTexts[currentTextIndex]}
            </motion.span>
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </div>
  );
}
