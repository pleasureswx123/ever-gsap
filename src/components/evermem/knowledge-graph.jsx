import React, { useEffect, useRef } from 'react';
import { Graph } from '@antv/g6';

export const KnowledgeGraph = ({ className = '' }) => {
  const containerRef = useRef(null);
  const graphRef = useRef(null);
  const isInitialized = useRef(false);

  useEffect(() => {
    if (!containerRef.current || isInitialized.current) return;

    const initGraph = async () => {
      // 动态导入 G6
      // const { Graph } = await import('@antv/g6');

      const container = containerRef.current;
      if (!container) return;

      // 获取容器尺寸
      const width = container.clientWidth || 800;
      const height = container.clientHeight || 600;

      // G6 v5 数据格式
      const data = {
        nodes: [
          {
            id: 'wangming',
            data: { label: 'WangMing\n(me)' },
            style: {
              x: width * 0.25,
              y: height * 0.3,
            },
          },
          {
            id: 'baidu',
            data: { label: 'Baidu' },
            style: {
              x: width * 0.75,
              y: height * 0.3,
            },
          },
          {
            id: 'ailab',
            data: { label: 'AI Lab' },
            style: {
              x: width * 0.75,
              y: height * 0.7,
            },
          },
          {
            id: 'lds',
            data: { label: 'LDS' },
            style: {
              x: width * 0.25,
              y: height * 0.7,
            },
          },
        ],
        edges: [
          {
            id: 'edge-1',
            source: 'wangming',
            target: 'baidu',
            data: { label: 'Works at' },
          },
          {
            id: 'edge-2',
            source: 'baidu',
            target: 'ailab',
            data: { label: 'Belongs to' },
          },
          {
            id: 'edge-3',
            source: 'ailab',
            target: 'lds',
            data: { label: 'Responsible of' },
          },
        ],
      };

      try {
        // 创建图实例
        const graph = new Graph({
          container: container,
          width,
          height,
          data,
          node: {
            type: 'circle',
            style: {
              size: 80,
              fill: '#5B8FF9',
              stroke: '#4A7FE8',
              lineWidth: 2,
              labelText: (d) => d.data?.label || '',
              labelFill: '#ffffff',
              labelFontSize: 14,
              labelFontWeight: 500,
            },
          },
          edge: {
            type: 'line',
            style: {
              stroke: '#5B8FF9',
              lineWidth: 2,
              endArrow: true,
              labelText: (d) => d.data?.label || '',
              labelFill: '#ffffff',
              labelFontSize: 12,
              labelBackground: true,
              labelBackgroundFill: 'rgba(0, 29, 61, 0.9)',
              labelPadding: [4, 8],
            },
          },
          layout: {
            type: 'preset',
          },
          behaviors: [
            'drag-canvas',
            'zoom-canvas',
            {
              type: 'drag-element',
              enable: true,
              // 禁用幽灵节点，避免出现重复节点
              shadow: false,
              // 拖动时不隐藏边
              hideEdge: 'none',
            },
          ],
        });

        await graph.render();
        graphRef.current = graph;
        isInitialized.current = true;
      } catch (error) {
        console.error('G6 initialization error:', error);
      }
    };

    initGraph();

    // 处理窗口大小变化
    const handleResize = () => {
      if (!containerRef.current || !graphRef.current) return;
      const newWidth = containerRef.current.clientWidth;
      const newHeight = containerRef.current.clientHeight;
      graphRef.current.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    // 清理函数
    return () => {
      window.removeEventListener('resize', handleResize);
      if (graphRef.current) {
        graphRef.current.destroy();
        graphRef.current = null;
      }
      isInitialized.current = false;
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`w-full h-full ${className}`}
    />
  );
};

export default KnowledgeGraph;

