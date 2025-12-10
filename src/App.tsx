import { useState, useMemo } from 'react';
import roadmapData from './data/roadmap.json';
import { RoadmapProcessor } from './services/RoadmapProcessor';
import { SkillTreeGraph } from './components/SkillTreeGraph';
import { NodeDetailsPanel } from './components/NodeDetailsPanel';
import type { LearningPath } from './schema';
import './App.css';

function App() {
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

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

  if (!processedData) return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      background: '#0f0f23',
      color: '#f87171',
      fontFamily: 'system-ui',
    }}>
      <div style={{
        textAlign: 'center',
        padding: '40px',
        background: 'rgba(248, 113, 113, 0.1)',
        borderRadius: '16px',
        border: '1px solid rgba(248, 113, 113, 0.3)',
      }}>
        <div style={{ fontSize: '48px', marginBottom: '16px' }}>⚠️</div>
        <h2 style={{ margin: '0 0 8px 0' }}>Error Processing Data</h2>
        <p style={{ margin: 0, color: '#94a3b8' }}>Check the console for details</p>
      </div>
    </div>
  );

  return (
    <div style={{
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      background: 'linear-gradient(180deg, #0a0a14 0%, #0f0f23 100%)',
      fontFamily: "'Inter', 'SF Pro Display', system-ui, sans-serif",
    }}>
      {/* Header */}
      <header style={{
        padding: '20px 32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
        background: 'rgba(15, 15, 35, 0.8)',
        backdropFilter: 'blur(12px)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {/* Logo */}
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '22px',
            boxShadow: '0 4px 20px rgba(102, 126, 234, 0.4)',
          }}>
            🧠
          </div>
          <div>
            <h1 style={{
              margin: 0,
              fontSize: '22px',
              fontWeight: 700,
              background: 'linear-gradient(90deg, #f8fafc 0%, #94a3b8 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              AI Learning Journey
            </h1>
            <p style={{
              margin: 0,
              fontSize: '13px',
              color: '#64748b',
            }}>
              Interactive Learning Journey Explorer
            </p>
          </div>
        </div>

        {/* Stats Badge */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '20px',
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 16px',
            borderRadius: '12px',
            background: 'rgba(102, 126, 234, 0.1)',
            border: '1px solid rgba(102, 126, 234, 0.2)',
          }}>
            <span style={{ fontSize: '14px' }}>📚</span>
            <span style={{ color: '#94a3b8', fontSize: '14px' }}>
              <strong style={{ color: '#f8fafc' }}>{processedData.nodes.length}</strong> Skills
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main style={{
        flex: 1,
        padding: '24px',
        overflow: 'hidden',
      }}>
        <div style={{
          height: '100%',
          borderRadius: '20px',
          overflow: 'hidden',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
          border: '1px solid rgba(255, 255, 255, 0.06)',
        }}>
          <SkillTreeGraph
            data={processedData}
            onNodeSelect={setSelectedNodeId}
          />
        </div>

        {/* Details Panel */}
        {selectedNode && (
          <NodeDetailsPanel
            node={selectedNode}
            onClose={() => setSelectedNodeId(null)}
          />
        )}
      </main>

      {/* Footer Status Bar */}
      <footer style={{
        padding: '12px 32px',
        borderTop: '1px solid rgba(255, 255, 255, 0.06)',
        background: 'rgba(15, 15, 35, 0.6)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        fontSize: '13px',
        color: '#64748b',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{
            display: 'inline-block',
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            background: selectedNodeId ? '#4ade80' : '#64748b',
            boxShadow: selectedNodeId ? '0 0 12px rgba(74, 222, 128, 0.6)' : 'none',
          }} />
          {selectedNodeId ? (
            <span>Viewing: <strong style={{ color: '#f8fafc' }}>{selectedNode?.title}</strong></span>
          ) : (
            <span>Click a node to view details</span>
          )}
        </div>
        <div style={{ color: '#475569' }}>
          Built with ❤️ for AI learners
        </div>
      </footer>
    </div>
  );
}

export default App;
