import React, { useMemo } from 'react';
import type { LearningPath, SkillNode } from '../schema';

interface Props {
    data: LearningPath;
    onNodeSelect: (nodeId: string) => void;
}

const CARD_WIDTH = 250;
const CARD_HEIGHT = 120;

export const SkillTreeGraph: React.FC<Props> = ({ data, onNodeSelect }) => {

    // 1. Calculate Content Size
    const contentSize = useMemo(() => {
        let maxX = 0;
        let maxY = 0;

        data.nodes.forEach(node => {
            const x = node.layout?.x ?? 0;
            const y = node.layout?.y ?? 0;
            maxX = Math.max(maxX, x + CARD_WIDTH);
            maxY = Math.max(maxY, y + CARD_HEIGHT);
        });

        return { width: maxX + 100, height: maxY + 100 };
    }, [data]);

    // 2. Generate Edges
    const edges = useMemo(() => {
        const nodeMap = new Map<string, SkillNode>();
        data.nodes.forEach(n => nodeMap.set(n.node_id, n));

        const edgeList: { id: string; d: string }[] = [];

        data.nodes.forEach(node => {
            if (!node.layout) return;
            const endX = node.layout.x + (CARD_WIDTH / 2);
            const endY = node.layout.y;

            node.prerequisites.forEach(prereqId => {
                const prereq = nodeMap.get(prereqId);
                if (prereq && prereq.layout) {
                    const startX = prereq.layout.x + (CARD_WIDTH / 2);
                    const startY = prereq.layout.y + CARD_HEIGHT;

                    const cp1Y = startY + 50;
                    const cp2Y = endY - 50;

                    // Using strict template literal with backticks
                    const d = `M ${startX},${startY} C ${startX},${cp1Y} ${endX},${cp2Y} ${endX},${endY}`;
                    edgeList.push({ id: `${prereqId}-${node.node_id}`, d });
                }
            });
        });

        return edgeList;
    }, [data]);

    return (
        <div style={{
            width: '100%',
            height: '800px',
            overflow: 'auto',
            position: 'relative',
            backgroundColor: '#f8fafc',
            border: '1px solid #e2e8f0'
        }}>
            <div style={{ width: contentSize.width, height: contentSize.height, position: 'relative' }}>

                {/* Layer 1: SVG Edges */}
                <svg width="100%" height="100%" style={{ position: 'absolute', top: 0, left: 0, pointerEvents: 'none' }}>
                    {edges.map(edge => (
                        <path
                            key={edge.id}
                            d={edge.d}
                            stroke="#94a3b8"
                            strokeWidth="2"
                            fill="none"
                        />
                    ))}
                </svg>

                {/* Layer 2: HTML Nodes */}
                {data.nodes.map(node => (
                    <div
                        key={node.node_id}
                        onClick={() => onNodeSelect(node.node_id)}
                        style={{
                            position: 'absolute',
                            width: `${CARD_WIDTH}px`,
                            height: `${CARD_HEIGHT}px`,
                            transform: `translate(${node.layout?.x ?? 0}px, ${node.layout?.y ?? 0}px)`,
                            backgroundColor: 'white',
                            borderRadius: '8px',
                            border: '1px solid #e2e8f0',
                            padding: '12px',
                            boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1)',
                            cursor: 'pointer',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                            transition: 'transform 0.2s',
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = `translate(${node.layout?.x ?? 0}px, ${(node.layout?.y ?? 0) - 2}px)`;
                            e.currentTarget.style.boxShadow = '0 4px 6px -1px rgb(0 0 0 / 0.1)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = `translate(${node.layout?.x ?? 0}px, ${node.layout?.y ?? 0}px)`;
                            e.currentTarget.style.boxShadow = '0 1px 3px 0 rgb(0 0 0 / 0.1)';
                        }}
                    >
                        <div>
                            <div style={{ fontSize: '12px', fontWeight: 600, color: '#64748b', marginBottom: '4px', textTransform: 'uppercase' }}>
                                {node.category}
                            </div>
                            <div style={{ fontWeight: 'bold', fontSize: '16px', color: '#1e293b' }}>
                                {node.title}
                            </div>
                        </div>
                        <div style={{ fontSize: '13px', color: '#475569' }}>
                            ⏱ {node.estimated_time}
                        </div>
                    </div>
                ))}

            </div>
        </div>
    );
};
