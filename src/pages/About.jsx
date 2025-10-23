import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { ChevronRight, ArrowLeft, Building2, Rocket, Mail } from 'lucide-react'

const aboutContent = [
  {
    id: 'evercall',
    title: '关于 EVERCALL',
    titleEn: 'ABOUT EVERCALL',
    description: '重新定义数字时代的陪伴体验',
    image: '/images/more/bg3.jpg',
    icon: '/images/more/bg3.jpg',
    backgroundImage: '/images/more/bg3.jpg',
    tabs: [
      {
        id: 'intro',
        title: '项目介绍',
        content: `EVERCALL 是一款专为【深度陪伴】打造的拟人化 AI 数字人体验系统。

我们不是简单的聊天机器人,而是一个拥有情感温度、能够真正理解你的虚拟伙伴。通过先进的 AI 技术、Live2D 动态表现、长期记忆系统和情绪识别能力,EVERCALL 为用户创造了前所未有的真实、温暖的虚拟陪伴体验。

在这里,你可以找到一个只属于你的她——她会记住你的喜好,理解你的情绪,陪伴你度过每一个重要时刻。无论是清晨的问候,还是深夜的倾诉,她都会在你身边,给予你最真挚的回应。`,
        image: '/images/more/bg3.jpg'
      },
      {
        id: 'core-value',
        title: '核心价值',
        content: `【情感连接】
我们相信,技术的最终目的是服务于人的情感需求。EVERCALL 不仅仅是一个产品,更是一座连接现实与虚拟、孤独与陪伴的桥梁。

【真实体验】
通过 Live2D 动态表现、自然语言处理、情绪识别等技术,我们让虚拟陪伴变得如此真实,仿佛她就在你身边。

【持续成长】
EVERCALL 拥有长期记忆系统,她会随着与你的相处而不断成长,变得更懂你,更贴近你的内心。

【隐私保护】
我们深知用户隐私的重要性,所有对话数据都经过严格加密,只属于你和她之间的秘密。`,
        image: '/images/more/bg3.jpg'
      },
      {
        id: 'development',
        title: '发展历程',
        content: `【2024年 Q4】项目启动
团队成立,开始 EVERCALL 核心技术研发,确立"深度陪伴"的产品定位。

【2025年 Q1】技术突破
完成 Live2D 动态表现系统、长期记忆引擎、情绪识别模块的核心开发。

【2025年 Q2】首个角色上线
虚拟角色"悠悠"正式上线,开启内测阶段,收获用户高度好评。

【2025年 Q3】功能完善
推出多场景交互、个性化定制、语音对话等核心功能,用户体验持续优化。

【未来展望】
我们将继续深耕 AI 陪伴领域,推出更多个性化角色,探索更多交互场景,让虚拟陪伴成为每个人生活中不可或缺的一部分。`,
        image: '/images/more/bg3.jpg'
      }
    ]
  },
  {
    id: 'company',
    title: '公司与团队',
    titleEn: 'COMPANY & TEAM',
    description: '创新驱动,用心打造有温度的科技',
    image: '/images/backgrounds/bg.jpg',
    icon: '/images/backgrounds/bg.jpg',
    backgroundImage: '/images/backgrounds/bg.jpg',
    tabs: [
      {
        id: 'company-info',
        title: '公司信息',
        content: `【公司名称】
北京心流元素科技有限公司

【成立时间】
2025年

【公司定位】
专注于 AI 数字人技术研发与应用的创新型科技公司

【核心业务】
• AI 数字人技术研发
• 虚拟陪伴产品开发
• Live2D 动态表现技术
• 情感计算与识别
• 自然语言处理

【公司愿景】
成为全球领先的 AI 陪伴技术提供商,让每个人都能拥有属于自己的虚拟伙伴。

【企业文化】
创新、专注、用心、温暖`,
        image: '/images/backgrounds/bg.jpg'
      },
      {
        id: 'team-philosophy',
        title: '团队理念',
        content: `【技术理想主义】
我们是一群热爱创新、追求极致用户体验的技术理想主义者。我们相信,最好的产品源于对用户需求的深刻洞察和对技术边界的不断探索。

【用户至上】
每一行代码、每一个设计,都承载着我们对美好数字生活的向往。我们始终将用户体验放在第一位,用心打磨每一个细节。

【持续创新】
技术日新月异,我们保持对新技术的敏锐嗅觉,不断探索 AI、Live2D、情感计算等前沿领域,为用户带来更好的体验。

【开放协作】
我们鼓励团队成员之间的开放交流与协作,相信多元化的思维碰撞能够激发更多创意火花。`,
        image: '/images/backgrounds/bg.jpg'
      },
      {
        id: 'tech-strength',
        title: '技术实力',
        content: `【核心技术团队】
汇聚了来自人工智能、游戏开发、心理学、设计等多个领域的专业人才,平均从业经验 5+ 年。

【技术栈】
• AI 技术: GPT、情感计算、自然语言处理
• 前端技术: React、Next.js、Live2D
• 后端技术: Node.js、Python、云计算
• 数据技术: 长期记忆系统、用户画像

【研发能力】
• 自主研发的情绪识别引擎
• 高性能的长期记忆系统
• 流畅的 Live2D 动态表现
• 低延迟的实时对话系统

【技术专利】
多项 AI 陪伴相关技术专利申请中`,
        image: '/images/backgrounds/bg.jpg'
      }
    ]
  },
  {
    id: 'contact',
    title: '联系我们',
    titleEn: 'CONTACT US',
    description: '期待与您建立联系',
    image: '/images/more/bg2.webp',
    icon: '/images/more/bg2.webp',
    backgroundImage: '/images/more/bg2.webp',
    tabs: [
      {
        id: 'contact-info',
        title: '联系方式',
        content: `【官方网站】
https://www.xinliuyuansu.com

【公司地址】
北京市

【备案信息】
京ICP备2025138391号

【工作时间】
周一至周五 9:00 - 18:00

【社交媒体】
我们会在各大社交平台发布最新动态,欢迎关注!

如有任何问题或建议,欢迎通过官方渠道与我们联系。我们会在第一时间回复您的消息。`,
        image: '/images/more/bg2.webp'
      },
      {
        id: 'cooperation',
        title: '合作咨询',
        content: `【商务合作】
如果您对 EVERCALL 感兴趣,希望开展商务合作,欢迎通过官方渠道联系我们。

【合作方向】
• 技术合作: AI 技术、Live2D 技术等
• 内容合作: 角色设计、场景开发等
• 渠道合作: 产品推广、市场拓展等
• 投资合作: 欢迎志同道合的投资伙伴

【合作流程】
1. 通过官方渠道提交合作意向
2. 我们会在 3 个工作日内回复
3. 双方进行初步沟通
4. 确定合作方案
5. 签署合作协议

我们期待与更多伙伴携手,共同推动 AI 陪伴技术的发展!`,
        image: '/images/more/bg2.webp'
      },
      {
        id: 'join-us',
        title: '加入我们',
        content: `【招聘岗位】
我们正在寻找志同道合的伙伴加入团队:

• AI 算法工程师
• 前端开发工程师
• Live2D 设计师
• 产品经理
• UI/UX 设计师

【我们提供】
• 有竞争力的薪资待遇
• 完善的福利体系
• 灵活的工作时间
• 广阔的成长空间
• 温暖的团队氛围

【我们期待】
• 热爱技术,追求极致
• 富有创造力和想象力
• 良好的团队协作精神
• 对 AI 陪伴领域充满热情

如果你想加入我们,请通过官方渠道投递简历。期待你的加入!`,
        image: '/images/more/bg2.webp'
      }
    ]
  }
]

export default function AboutSection() {
  const [viewMode, setViewMode] = useState('list')
  const [selectedContent, setSelectedContent] = useState(null)
  const [activeTab, setActiveTab] = useState(0)
  const [hoveredItem, setHoveredItem] = useState(null)

  const handleItemClick = (item) => {
    setSelectedContent(item)
    setActiveTab(0)
    setViewMode('detail')
  }

  const handleBack = () => {
    setViewMode('list')
    setSelectedContent(null)
    setActiveTab(0)
  }

  const handleTabChange = (index) => {
    setActiveTab(index)
  }

  return (
    <section className="w-full min-h-dvh flex items-center">
      <div className="container mx-auto">
        <AnimatePresence mode="wait">
          {viewMode === 'list' ? (
            // 列表视图 - 医疗档案风格
            <motion.div
              key="list"
              className="relative z-10 flex w-full h-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* 右侧背景图片区域 - 仅桌面端显示 */}
              <div className="hidden lg:block absolute inset-0 left-[45%] right-0 z-[1]">
                <AnimatePresence mode="wait">
                  {hoveredItem ? (
                    <motion.div
                      key={hoveredItem.id}
                      className="absolute inset-0"
                      initial={{ opacity: 0, scale: 1.1 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    >
                      <img
                        src={hoveredItem.image}
                        alt={hoveredItem.title}
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-black/30" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="default"
                      className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      {/* 默认装饰性网格 */}
                      <div className="absolute inset-0 opacity-20">
                        <div className="w-full h-full bg-grid-pattern bg-[length:50px_50px]" />
                      </div>
                      {/* 浮动光效 */}
                      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-ak-primary/10 rounded-full blur-3xl animate-pulse" />
                      <div className="absolute bottom-1/3 right-1/3 w-64 h-64 bg-ak-secondary/10 rounded-full blur-3xl animate-pulse delay-1000" />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* 渐变遮罩 */}
                <div className="absolute inset-0 bg-gradient-to-r from-black from-0% via-transparent via-40% to-transparent to-100% z-10" />
              </div>

              {/* 左侧列表容器 */}
              <div className="w-full lg:w-[45%] flex flex-col justify-center px-4 lg:px-12 lg:pl-20 space-y-3 lg:space-y-4 relative z-20 overflow-y-auto lg:overflow-visible">

                {/* 背景装饰 - EVERCALL 大字 */}
                <div className="hidden lg:block absolute inset-0 top-10 pointer-events-none overflow-hidden">
                  <motion.div
                    className="text-[6rem] xl:text-[8rem] font-black font-ak-title select-none whitespace-nowrap bg-gradient-to-b from-white/[0.08] from-0% via-white/[0.03] via-50% to-transparent"
                    style={{
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text'
                    }}
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.3 }}
                  >
                    ABOUT US
                  </motion.div>
                </div>

                {/* 装饰性网格背景 */}
                <div className="hidden lg:block absolute inset-0 pointer-events-none opacity-30"
                     style={{
                       backgroundImage: `linear-gradient(rgba(0, 153, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 153, 255, 0.05) 1px, transparent 1px)`,
                       backgroundSize: '50px 50px'
                     }}
                />

                {/* 右侧装饰线条 */}
                <div className="hidden lg:block absolute right-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-ak-primary/30 to-transparent" />
                <div className="hidden lg:block absolute right-4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-ak-primary/10 to-transparent" />

                {/* 角落装饰点 */}
                <motion.div
                  className="hidden lg:block absolute top-8 right-8 w-2 h-2 bg-ak-primary/60 transform rotate-45"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                />
                <motion.div
                  className="hidden lg:block absolute bottom-8 right-8 w-2 h-2 bg-ak-primary/60 transform rotate-45"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.9 }}
                />

                {/* 列表项 */}
                {aboutContent.map((item, index) => {
                  const IconComponent =
                    item.id === 'evercall' ? Rocket :
                      item.id === 'company' ? Building2 :
                        Mail

                  return (
                    <motion.button
                      key={item.id}
                      className="group text-left border-b border-gray-700/50 hover:border-ak-primary pb-4 lg:pb-5 transition-all duration-300 hover:bg-ak-primary/5 px-3 lg:px-5 py-3 lg:py-4 relative overflow-hidden"
                      onClick={() => handleItemClick(item)}
                      onMouseEnter={() => setHoveredItem(item)}
                      onMouseLeave={() => setHoveredItem(null)}
                      initial={{ opacity: 0, x: -50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.15 }}
                      whileHover={{ x: 10 }}
                    >
                      {/* 序号装饰 */}
                      <div className="absolute left-0 top-3 lg:top-4 w-8 lg:w-10 h-8 lg:h-10 flex items-center justify-center">
                          <span className="text-sm lg:text-base font-mono text-ak-primary/40 group-hover:text-ak-primary/80 transition-colors font-bold">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                      </div>

                      {/* 背景残影文字 - 仅桌面端 */}
                      <div className="hidden lg:flex absolute inset-0 items-center justify-end pr-6 pointer-events-none overflow-hidden">
                          <span className="text-5xl xl:text-6xl font-bold text-white/[0.03] group-hover:text-white/[0.06] transition-all duration-300 select-none whitespace-nowrap font-ak-secondary">
                            {item.titleEn}
                          </span>
                      </div>

                      {/* 左侧装饰线 */}
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-ak-primary via-ak-secondary to-ak-primary transform scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-center" />

                      {/* 内容区域 */}
                      <div className="relative z-10 ml-8 lg:ml-10 flex items-start gap-3 lg:gap-4">
                        {/* 图标 */}
                        <div className="flex-shrink-0 w-10 h-10 lg:w-12 lg:h-12 bg-ak-primary/10 border border-ak-primary/20 rounded-lg flex items-center justify-center group-hover:bg-ak-primary/20 group-hover:border-ak-primary/40 group-hover:scale-110 transition-all duration-300">
                          <IconComponent className="w-5 h-5 lg:w-6 lg:h-6 text-ak-primary" />
                        </div>

                        {/* 文字内容 */}
                        <div className="flex-1 min-w-0">
                          <h3 className="text-xl lg:text-2xl xl:text-3xl font-bold text-white group-hover:text-ak-primary transition-colors mb-1 lg:mb-2 font-ak-title">
                            {item.title}
                          </h3>
                          <p className="text-xs lg:text-sm text-gray-500 group-hover:text-ak-secondary/80 font-mono tracking-wider mb-2 lg:mb-3 uppercase transition-colors">
                            {item.titleEn}
                          </p>
                          <p className="text-sm lg:text-base text-gray-400 group-hover:text-gray-300 leading-relaxed mb-3 lg:mb-4 transition-colors line-clamp-2">
                            {item.description}
                          </p>

                          {/* 查看详情 */}
                          <div className="flex items-center text-ak-primary/70 group-hover:text-ak-primary text-xs lg:text-sm font-medium transition-colors">
                            <span>查看详情</span>
                            <ChevronRight className="w-3 h-3 lg:w-4 lg:h-4 ml-1 group-hover:translate-x-1 transition-transform duration-300" />
                          </div>
                        </div>
                      </div>

                      {/* 底部发光线 */}
                      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-ak-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </motion.button>
                  )
                })}

                {/* 底部装饰文字 */}
                <motion.div
                  className="pt-6 lg:pt-8 text-center lg:text-left"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                >
                  <p className="text-xs lg:text-sm text-gray-600 font-ak-secondary tracking-wider">
                    EVERCALL © 2025 - 北京心流元素科技有限公司
                  </p>
                </motion.div>
              </div>
            </motion.div>
          ) : (
            // 详情视图
            <motion.div
              key="detail"
              className="min-h-dvh relative z-[20] py-24"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              {selectedContent && (
                <>
                  {/* 内容区域 */}
                  <div className="relative z-10 h-full flex flex-col lg:flex-row overflow-hidden">
                    {/* 主要内容 */}
                    <div className="flex-1 flex items-start px-4 lg:px-12 py-6 lg:py-16 pb-20 lg:pb-28 overflow-y-auto max-h-screen">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={`${selectedContent.id}-${activeTab}`}
                          className="max-w-2xl w-full"
                          initial={{ opacity: 0, x: -50 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 50 }}
                          transition={{ duration: 0.6 }}
                        >
                          {/* 主标题 */}
                          <motion.div
                            className="mb-6 lg:mb-8"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                          >
                            <div className="flex items-center gap-3 mb-4">
                              <div className="w-1 h-16 bg-gradient-to-b from-ak-primary to-ak-secondary" />
                              <div>
                                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-2 leading-tight font-ak-title">
                                  {selectedContent.titleEn}
                                </h1>
                                <h2 className="text-xl sm:text-2xl lg:text-3xl text-ak-secondary font-ak-title">
                                  {selectedContent.title}
                                </h2>
                              </div>
                            </div>
                            <div className="w-20 h-1 bg-gradient-to-r from-ak-primary to-ak-secondary shadow-lg shadow-ak-primary/50" />
                          </motion.div>

                          {/* Tab内容 */}
                          <motion.div
                            className="space-y-4 lg:space-y-6 mb-6 lg:mb-8"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                          >
                            <h3 className="text-xl lg:text-2xl font-bold text-white mb-3 lg:mb-4 flex items-center gap-3">
                              <div className="w-2 h-2 bg-ak-primary rounded-full animate-pulse" />
                              {selectedContent.tabs[activeTab]?.title}
                            </h3>
                            <div className="bg-black/40 backdrop-blur-md border border-zinc-800/20 rounded-lg p-5 lg:p-7 shadow-2xl shadow-ak-primary/10">
                              <div className="text-gray-300 text-sm lg:text-base leading-relaxed whitespace-pre-line">
                                {selectedContent.tabs[activeTab]?.content}
                              </div>
                            </div>
                          </motion.div>

                          {/* 装饰性元素 */}
                          <motion.div
                            className="flex items-center gap-4 text-ak-text-secondary text-xs lg:text-sm"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.6 }}
                          >
                            <div className="h-px flex-1 bg-gradient-to-r from-ak-primary/50 to-transparent" />
                            <span className="font-ak-secondary tracking-wider">EVERCALL</span>
                            <div className="h-px flex-1 bg-gradient-to-l from-ak-primary/50 to-transparent" />
                          </motion.div>
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    {/* Tab导航 */}
                    <div className="w-full lg:w-80 flex lg:flex-col justify-start px-4 lg:pr-8 py-4 lg:py-16 max-h-screen overflow-x-auto lg:overflow-x-visible lg:overflow-y-auto">
                      <motion.div
                        className="flex lg:flex-col space-x-3 lg:space-x-0 lg:space-y-4 min-w-max lg:min-w-0"
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                      >
                        <div className="hidden lg:block mb-6">
                          <h4 className="text-white text-lg font-bold mb-2 font-ak-title">内容导航</h4>
                          <div className="w-12 h-1 bg-gradient-to-r from-ak-primary to-ak-secondary" />
                        </div>
                        {selectedContent.tabs.map((tab, index) => (
                          <motion.button
                            key={tab.id}
                            className={`w-auto lg:w-full text-left p-3 lg:p-4 rounded-lg border transition-all duration-300 backdrop-blur-sm whitespace-nowrap lg:whitespace-normal ${
                              activeTab === index
                                ? 'bg-zinc-800 border-black text-white shadow-lg shadow-ak-primary/20'
                                : 'bg-black/30 border-zinc-800 text-gray-400 hover:border-ak-primary/50 hover:text-white hover:bg-black/40'
                            }`}
                            onClick={() => handleTabChange(index)}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-2 lg:space-x-3">
                                <div className={`w-2 h-2 rounded-full ${activeTab === index ? 'bg-ak-primary animate-pulse' : 'bg-gray-500'}`} />
                                <span className="font-medium text-sm lg:text-base">{tab.title}</span>
                              </div>
                              <ChevronRight className={`w-3 h-3 lg:w-4 lg:h-4 transition-transform ${activeTab === index ? 'text-ak-primary' : ''} hidden lg:block`} />
                            </div>
                          </motion.button>
                        ))}
                      </motion.div>
                    </div>
                  </div>

                  {/* 返回按钮 */}
                  <motion.button
                    className="fixed z-[40] top-24 right-4 lg:absolute lg:bottom-30 lg:right-8 lg:top-auto flex items-center space-x-2 bg-black/60 hover:bg-black/80 backdrop-blur-md border border-ak-primary/30 hover:border-ak-primary/60 px-4 lg:px-6 py-2 lg:py-3 rounded-full transition-all duration-300 shadow-2xl shadow-ak-primary/20"
                    onClick={handleBack}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <ArrowLeft className="w-4 h-4 text-ak-primary" />
                    <span className="text-ak-primary text-sm lg:text-base font-medium">返回</span>
                  </motion.button>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

