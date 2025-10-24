import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Graph } from '@antv/g6';
import {
  Search,
  Filter,
  RotateCcw,
  Download,
  Settings,
  Database,
  Users,
  FileText,
  Brain,
  Calendar,
  MapPin,
  User,
  Building,
  TestTube
} from 'lucide-react';
import {useGSAP} from "@gsap/react";
import gsap from "gsap";

export const KnowledgeGraphSection = () => {
  const containerRef = useRef(null);
  const graphRef = useRef(null);
  const [graphReady, setGraphReady] = useState(false);

  // 图谱统计数据
  const graphStats = {
    entities: 141,
    relations: 102,
    density: 0.72
  };

  // 实体类型统计
  const entityTypes = [
    { icon: User, label: 'objects', count: 39, color: '#3B82F6' },
    { icon: Building, label: 'organizations', count: 34, color: '#8B5CF6' },
    { icon: FileText, label: 'concepts', count: 30, color: '#10B981' },
    { icon: Users, label: 'persons', count: 28, color: '#F59E0B' },
    { icon: MapPin, label: 'locations', count: 7, color: '#EF4444' },
    { icon: User, label: 'object', count: 1, color: '#6B7280' },
    { icon: Building, label: 'org', count: 1, color: '#EC4899' },
    { icon: TestTube, label: 'test', count: 1, color: '#14B8A6' },
  ];

  // 节点类型配置
  const nodeTypes = [
    { label: 'Person', color: '#3B82F6' },
    { label: 'Organization', color: '#8B5CF6' },
    { label: 'Technology', color: '#10B981' },
    { label: 'Concept', color: '#F59E0B' },
    { label: 'Memory', color: '#EF4444' },
    { label: 'Event', color: '#EC4899' },
  ];

  const graphData = useMemo(() => {
    const count = 120;
    const nodes = Array.from({ length: count }, (_, i) => {
      const t = nodeTypes[i % nodeTypes.length];
      return {
        id: `${i}`,
        data: { type: t.label, label: `${t.label}-${i}` },
        style: {
          r: 10 + (i % 3),
          fill: t.color,
          stroke: '#333333',
          lineWidth: 1,
        },
      };
    });

    const edges = [];
    const edgeKey = new Set();
    for (let i = 0; i < count; i++) {
      const connections = 1 + Math.floor(Math.random() * 3);
      for (let k = 0; k < connections; k++) {
        const target = Math.floor(Math.random() * count);
        if (target === i) continue; //  self-loop
        const key = `${i}~${target}`; // G6 v5 edge key  avoid duplicates
        if (edgeKey.has(key)) continue;
        edgeKey.add(key);
        edges.push({ id: `${i}-${target}-${k}`, source: `${i}`, target: `${target}` });
      }
    }
    return { nodes, edges };
  }, []);

  // 统一布局配置，便于复用与重置（G6 v5.0.49）
  const layoutCfg = useMemo(() => ({
    type: 'fruchterman',
    gravity: 6,
    speed: 5,
    maxIteration: 1000,
    clustering: true,
    nodeClusterBy: 'type',
    clusterGravity: 2,
    workerEnabled: false,
  }), []);


  useEffect(() => {
    if (!containerRef.current) return;
    // 避免重复初始化（严格模式下 effect 触发两次）
    if (graphRef.current) return;

    const g = new Graph({
      container: containerRef.current,
      data: graphData,
      theme: 'dark',
      autoFit: 'center',
      node: {
        type: 'circle',
        style: {
          labelFill: '#E0E0E0',
          labelPlacement: 'center',
          labelText: (d) => d?.data?.label ?? d?.id,
        },
      },
      edge: {
        type: 'line',
        style: {
          stroke: '#444',
          opacity: 0.5,
          endArrow: true,
        },
      },
      layout: layoutCfg,
      behaviors: ['drag-canvas', 'zoom-canvas', 'drag-element', 'click-select'],
    });

    graphRef.current = g;
    g.render();
    setGraphReady(true);

    const resize = () => {
      if (!containerRef.current) return;
      const { clientWidth, clientHeight } = containerRef.current;
      // @ts-ignore - G6 v5 提供 resize 方法
      g.resize?.(clientWidth, clientHeight);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(containerRef.current);

    return () => {
      ro.disconnect();
      try { g.stopLayout?.(); } catch { /* ignore */ }
      g.destroy();
      graphRef.current = null;
    };
  }, [graphData]);

  const handleReset = () => {
    const g = graphRef.current;
    if (!g) return;
    try { g.fitView?.(); } catch {/* ignore */}
    try { g.setLayout?.(layoutCfg); } catch {/* ignore */}
    try { g.layout?.(layoutCfg); } catch {/* ignore */}
  };

  useGSAP(() => {
    const timeline7 = gsap.timeline({
      scrollTrigger: {
        trigger: '#KnowledgeGraphSection',
        start: 'top center',
        end: 'bottom bottom',
        // toggleActions: 'play pause reverse pause',
        // pin: true,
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
  })

  return (
    <section id="KnowledgeGraphSection" className="w-full min-h-dvh flex items-center px-8 py-24">
      <div className="container mx-auto">
        {/* 主标题 */}
        <div className="col-center mb-4">
          <h2 className="title text-4xl font-bold text-white mb-4">
            知识图谱可视化
          </h2>
          <p className="desc text-[#9CA3AF] text-lg">
            探索记忆网络中的复杂关联关系
          </p>
        </div>

        {/* 主要内容区域 */}
        <div className="graph-main-con grid grid-cols-12 gap-6 h-[800px]">
          {/* 中央图谱区域 */}
          <div className="col-span-8 bg-[#1A1A1A] rounded-lg border border-[#333333] relative overflow-hidden">
            {/* 顶部工具栏 */}
            <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 text-xs text-[#9CA3AF]">
                  <span className="text-[#3B82F6]">288 Nodes</span>
                  <span>•</span>
                  <span className="text-[#8B5CF6]">176 Relations</span>
                  <span>•</span>
                  <span className="text-[#F59E0B]">Double-click Drag</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={handleReset} className="p-2 bg-[#0F0F0F] rounded-lg border border-[#333333] hover:border-[#404040] transition-colors">
                  <RotateCcw className="w-4 h-4 text-[#9CA3AF]" strokeWidth={1.5} />
                </button>
              </div>
            </div>

            {/* 图谱可视化区域 */}
            <div ref={containerRef} className="w-full h-full bg-gradient-to-br from-[#0F0F0F] to-[#1A1A1A]" />
            <div className="absolute inset-0 opacity-0"></div>
            {!graphReady && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-center">
                  <div className="w-16 h-16 bg-[#2563EB] rounded-full flex items-center justify-center mb-4 mx-auto">
                    <Brain className="w-8 h-8 text-white" strokeWidth={1.5} />
                  </div>
                  <p className="text-[#9CA3AF] text-sm">知识图谱加载中...</p>
                  <p className="text-[#6B7280] text-xs mt-2">复杂的网络关系正在构建</p>
                </div>
              </div>
            )}

            {/* 节点类型图例 */}
            <div className="absolute bottom-4 left-4 bg-[#0F0F0F] rounded-lg border border-[#333333] p-3">
              <h4 className="text-xs font-medium text-[#9CA3AF] mb-2">Node Types</h4>
              <div className="grid grid-cols-2 gap-2">
                {nodeTypes.map((type, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: type.color }}
                    />
                    <span className="text-xs text-[#E0E0E0]">{type.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 底部操作区 */}
            <div className="absolute bottom-4 right-4 flex items-center gap-2">
              <div className="bg-[#0F0F0F] rounded-lg border border-[#333333] px-3 py-2">
                <span className="text-xs text-[#9CA3AF]">图谱操作</span>
              </div>
              <button className="px-3 py-2 bg-[#2563EB] text-white rounded-lg text-xs font-medium hover:bg-[#1D4ED8] transition-colors">
                搜索实体
              </button>
              <button className="px-3 py-2 bg-[#0F0F0F] border border-[#333333] text-[#E0E0E0] rounded-lg text-xs font-medium hover:border-[#404040] transition-colors">
                确选条件
              </button>
            </div>
          </div>

          {/* 右侧统计面板 */}
          <div className="col-span-4 space-y-6">
            {/* 图谱统计 */}
            <div className="graph-rightpanel bg-[#1A1A1A] rounded-lg border border-[#333333] p-4">
              <h3 className="text-lg font-bold text-white mb-4">Graph Statistics</h3>
              <div className="space-y-3">
                <div className="graph-row-line flex justify-between items-center">
                  <span className="text-[#9CA3AF] text-sm">Entities</span>
                  <span className="text-white font-semibold">{graphStats.entities}</span>
                </div>
                <div className="graph-row-line flex justify-between items-center">
                  <span className="text-[#9CA3AF] text-sm">Relations</span>
                  <span className="text-white font-semibold">{graphStats.relations}</span>
                </div>
                <div className="graph-row-line flex justify-between items-center">
                  <span className="text-[#9CA3AF] text-sm">Density</span>
                  <span className="text-[#93C5FD] font-semibold">{graphStats.density}</span>
                </div>
              </div>
            </div>

            {/* 实体类型统计 */}
            <div className="graph-rightpanel bg-[#1A1A1A] rounded-lg border border-[#333333] p-4">
              <h3 className="text-lg font-bold text-white mb-4">Entity Types</h3>
              <div className="space-y-3">
                {entityTypes.map((type, index) => {
                  const Icon = type.icon;
                  return (
                    <div key={index} className="graph-row-line flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Icon
                          className="w-4 h-4"
                          style={{ color: type.color }}
                          strokeWidth={1.5}
                        />
                        <span className="text-[#E0E0E0] text-sm">{type.label}</span>
                      </div>
                      <span className="text-[#9CA3AF] text-sm font-medium">{type.count}</span>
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

export default KnowledgeGraphSection;
