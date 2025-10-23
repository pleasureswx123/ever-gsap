import React from 'react';
import { Shield, Settings, FileText, Lock, UserCheck, Database, BarChart3 } from 'lucide-react';

export const ComplianceRiskControlSection = () => {
  const features = [
    {
      icon: Shield,
      title: '数据合规与安全机制',
      description: '遵循《网络安全法》《数据安全法》《个人信息保护法》，支持国内主流云厂商部署，提供数据加密、访问控制与全链路审计，确保企业级数据安全。',
    },
    {
      icon: Settings,
      title: '内容边界管理',
      description: '内置过滤与审查机制，支持敏感话题识别与人工复核，避免越权访问用户与不当记忆存储，确保应用安全稳定。',
    },
    {
      icon: FileText,
      title: '模型透明与风控',
      description: 'EverMem 记忆引擎可解释性和可追溯性，所有记忆写入、检索、表征过程可追踪监控，满足企业与监管计需求。',
    },
  ];

  const complianceActions = [
    {
      icon: FileText,
      label: '执行《数据安全与合规指南》',
      color: '#93C5FD',
    },
    {
      icon: UserCheck,
      label: '敏感话题支持人工复核',
      color: '#0F766E',
    },
    {
      icon: Lock,
      label: '用户数据全程加密与权限隔离',
      color: '#93C5FD',
    },
    {
      icon: BarChart3,
      label: '提供审计日志与合规报表',
      color: '#0F766E',
    },
  ];

  return (
    <section id="ComplianceRiskControlSection" className="w-full min-h-dvh flex items-center px-8 py-24">
      <div className="container mx-auto">
        {/* 主标题 */}
        <div className="col-center mb-10">
          <h2 className="text-4xl font-bold text-white mb-6">
            合规与风控
          </h2>
        </div>

        {/* 主要内容区域 */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* 左侧：三个功能模块 */}
          <div className="space-y-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className={`left-card-${index + 1} bg-[#1A1A1A] rounded-lg p-6 border border-[#333333] hover:bg-[#252525] transition-colors`}
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[#1A1A1A] border border-[#333333] flex items-center justify-center">
                      <Icon className="w-5 h-5 text-[#93C5FD]" strokeWidth={1.5} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-white mb-3">
                        {feature.title}
                      </h3>
                      <p className="text-[#E0E0E0] leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 右侧：合规操作按钮 */}
          <div className="space-y-6">
            {complianceActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <div
                  key={index}
                  className={`right-card-${index + 1} bg-[#1A1A1A] rounded-lg p-6 border border-[#333333] hover:bg-[#252525] transition-colors cursor-pointer group`}
                  style={{
                    borderLeftColor: action.color,
                    borderLeftWidth: '4px',
                  }}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: `${action.color}20` }}
                    >
                      <Icon
                        className="w-5 h-5"
                        style={{ color: action.color }}
                        strokeWidth={1.5}
                      />
                    </div>
                    <div className="flex-1">
                      <p className="text-[#E0E0E0] font-medium group-hover:text-white transition-colors">
                        {action.label}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComplianceRiskControlSection;
