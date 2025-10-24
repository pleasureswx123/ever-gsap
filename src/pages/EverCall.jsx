import Hero from '../components/evercall/Hero.jsx'
import WorkflowDiagram from '../components/evercall/WorkflowDiagram.jsx'
import EverCallLLMInfo from '../components/evercall/EverCallLLMInfo.jsx'
import EverCallTopic2 from '../components/evercall/EverCallTopic2.jsx'
import EverActControl from '../components/evercall/EverActControl.jsx'
import AnalysisDashboard from '../components/evercall/AnalysisDashboard.jsx'
import EverCallTopicControl from '../components/evercall/EverCallTopicControl.jsx'
import EverActRelationalDynamics from '../components/evercall/EverActRelationalDynamics.jsx'
import EverCallTopicPanel from '../components/evercall/EverCallTopicPanel.jsx'


const EverCall = () => {
  return (
    <div>
      <Hero />
      <WorkflowDiagram />
      <EverCallLLMInfo />
      <EverActControl />
      <EverCallTopicPanel />
      <EverCallTopicControl />
      <EverActRelationalDynamics />
      <EverCallTopic2
        reverse
        badge="Rhythm Control"
        title="节拍控制"
        description="对对话节奏进行精准把控，提升交流的顺畅与自然感。"
        features={[{
          title: "不止基于文本内容",
          description: "在分析对话节拍的过程中，会结合小模型群基于对话文本内容的分析和用户语音输入时的语速、语气、音量变化。"
        }, {
          title: "多维度节拍分析",
          description: "从时间、情绪、目标、环境、认知负荷等维度做出实时分析，为行为控制和话题选择提供参考。"
        }]}
      >
        <div className="mt-8 max-w-7xl mx-auto">
          <AnalysisDashboard/>
        </div>
      </EverCallTopic2>
    </div>
  )
}

export default EverCall
