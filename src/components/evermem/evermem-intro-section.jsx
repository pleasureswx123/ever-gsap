import React from 'react';
import { Users, Bot, Heart } from 'lucide-react';

export const EverMemIntroSection = () => {
  const features = [
    {
      title: '调用体验',
      description: '云端部署，调用便捷，降低集成门槛',
    },
    {
      title: '性能表现',
      description: '具备领先的检索精度，确保记忆匹配准确性',
    },
    {
      title: '响应效率',
      description: '拥有快速的响应速度，适配数字人实时交互需求',
    },
  ];

  const useCases = [
    {
      icon: Users,
      label: '数字员工',
    },
    {
      icon: Bot,
      label: '智能助手',
    },
    {
      icon: Heart,
      label: '情感陪伴数字人',
    },
  ];

  return (
    <section id="EverMemIntroSection" className="h-screen w-full overflow-hidden flex items-center">
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* 左侧内容区 */}
          <div className="space-y-8">
            {/* 标签 */}
            <div className="inline-block">
              <span className="text-xs font-semibold text-[#93C5FD] bg-[#1A1A1A] px-4 py-2 rounded-lg border border-[#333333]">
                We're live!
              </span>
            </div>

            {/* 主标题 */}
            <h1 className="text-4xl md:text-5xl font-bold leading-tight text-white">
              EverMem：数字人实时交互专用
              <span className="block mt-2 text-[#93C5FD]">长期记忆引擎</span>
            </h1>

            {/* 描述 */}
            <p className="text-lg text-[#E0E0E0] leading-relaxed max-w-xl">
              专为数字人实时交互场景打造的高度智能化云端长期记忆引擎
            </p>

            {/* 特性列表 */}
            <div className="space-y-6 pt-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4"
                >
                  <div className="flex-shrink-0 w-1 h-1 rounded-full bg-[#93C5FD] mt-3" />
                  <div>
                    <h3 className="text-white font-semibold mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-[#9CA3AF] leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* 右侧卡片区 */}
          <div className="flex justify-center items-center">
            {/* 应用场景卡片 */}
            <div className="w-full bg-[#1A1A1A] border border-[#333333] rounded-lg p-8 hover:bg-[#252525] transition-colors">
              <h3 className="text-2xl font-bold text-white mb-8 text-center">应用场景</h3>
              <div className="grid grid-cols-3 gap-6">
                {useCases.map((useCase, index) => {
                  const Icon = useCase.icon;
                  return (
                    <div
                      key={index}
                      className="flex flex-col items-center gap-4 p-6 rounded-lg bg-black border border-[#333333] hover:bg-[#1A1A1A] transition-colors"
                    >
                      <div className="w-16 h-16 rounded-full bg-[#1A1A1A] border border-[#333333] flex items-center justify-center">
                        <Icon className="w-8 h-8 text-[#93C5FD]" strokeWidth={1.5} />
                      </div>
                      <span className="text-sm text-[#E0E0E0] text-center font-medium">
                        {useCase.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EverMemIntroSection;

