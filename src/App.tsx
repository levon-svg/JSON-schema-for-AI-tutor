import { useState, useMemo } from 'react';
import roadmapData from './data/roadmap.json';
import { RoadmapProcessor } from './services/RoadmapProcessor';
import { SkillTreeGraph } from './components/SkillTreeGraph';
import { NodeDetailsPanel } from './components/NodeDetailsPanel';
import type { LearningPath } from './schema';
import './App.css';

function App() {
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  // 1. Process the Mock Data (Layout Calculation)
  // In a real app, this happens once when data loads.
  const processedData = useMemo(() => {
    try {
      return RoadmapProcessor.process(roadmapData as unknown as LearningPath);
    } catch (e) {
      console.error("Layout Error:", e);
      return null;
    }
  }, []);

  const selectedNode = useMemo(() => {
    if (!processedData || !selectedNodeId) return null;
    return processedData.nodes.find(n => n.node_id === selectedNodeId) || null;
  }, [processedData, selectedNodeId]);

  if (!processedData) return <div>Error processing roadmap data. Check console.</div>;

  return (
    <div style={{ padding: '20px', height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <h1 style={{ marginBottom: '20px' }}>AI Skill Tree Demo</h1>

      <div style={{ flex: 1, border: '1px solid #ccc', borderRadius: '8px', overflow: 'hidden', position: 'relative' }}>
        <SkillTreeGraph
          data={processedData}
          onNodeSelect={setSelectedNodeId}
        />

        {/* Layer 2: Details Panel Overlay */}
        {selectedNode && (
          <NodeDetailsPanel
            node={selectedNode}
            onClose={() => setSelectedNodeId(null)}
          />
        )}
      </div>

      <div style={{ marginTop: '20px', padding: '10px', background: '#f0f0f0', borderRadius: '4px' }}>
        <strong>Selected Node:</strong> {selectedNodeId || "None"}
      </div>
    </div>
  );
}

export default App;
