import Hero from '../components/evermem/Hero.jsx'
import { EverMemIntroSection } from '../components/evermem/evermem-intro-section.jsx';
import SemanticComparisonSection from "../components/evermem/semantic-comparison-section.jsx";
import { AdaptiveAlgorithmSection } from "../components/evermem/adaptive-algorithm-section.jsx";
import { GraphEnhancementSection } from "../components/evermem/graph-enhancement-section.jsx";
import { ComplianceRiskControlSection } from "../components/evermem/compliance-risk-control-section.jsx";
import { MemoryDetailsSection } from "../components/evermem/memory-details-section.jsx";
import KnowledgeGraphSection from "../components/evermem/knowledge-graph-section.jsx";


const EverMem = () => {
  return (
    <div>
      <Hero />
      <EverMemIntroSection />
      <SemanticComparisonSection />
      <AdaptiveAlgorithmSection />
      <GraphEnhancementSection />
      <MemoryDetailsSection />
      <ComplianceRiskControlSection />
      <KnowledgeGraphSection />
    </div>
  )
}

export default EverMem
