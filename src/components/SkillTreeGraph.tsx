import React, { useMemo } from 'react';
import type { LearningPath, SkillNode } from '../schema';

interface Props {
    data: LearningPath;
    onNodeSelect: (nodeId: string) => void;
}

const CARD_WIDTH = 280;
const CARD_HEIGHT = 140;

// Category color mapping for visual distinction
const getCategoryColors = (category: string) => {
    const colors: Record<string, { gradient: string; border: string; glow: string; badge: string }> = {
        'fundamentals': {
            gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            border: '#667eea',
            glow: 'rgba(102, 126, 234, 0.4)',
            badge: '#667eea'
        },
        'core': {
            gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            border: '#f5576c',
            glow: 'rgba(245, 87, 108, 0.4)',
            badge: '#f5576c'
        },
        'advanced': {
            gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
            border: '#4facfe',
            glow: 'rgba(79, 172, 254, 0.4)',
            badge: '#4facfe'
        },
        'specialization': {
            gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
            border: '#43e97b',
            glow: 'rgba(67, 233, 123, 0.4)',
            badge: '#43e97b'
        },
        'default': {
            gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
            border: '#a8edea',
            glow: 'rgba(168, 237, 234, 0.4)',
            badge: '#64748b'
        }
    };
    return colors[category.toLowerCase()] || colors['default'];
};

export const SkillTreeGraph: React.FC<Props> = ({ data, onNodeSelect }) => {

    const contentSize = useMemo(() => {
        let maxX = 0;
        let maxY = 0;

        data.nodes.forEach(node => {
            const x = node.layout?.x ?? 0;
            const y = node.layout?.y ?? 0;
            maxX = Math.max(maxX, x + CARD_WIDTH);
            maxY = Math.max(maxY, y + CARD_HEIGHT);
        });

        return { width: maxX + 150, height: maxY + 150 };
    }, [data]);

    const edges = useMemo(() => {
        const nodeMap = new Map<string, SkillNode>();
        data.nodes.forEach(n => nodeMap.set(n.node_id, n));

        const edgeList: { id: string; d: string; gradient: string }[] = [];

        data.nodes.forEach(node => {
            if (!node.layout) return;
            const endX = node.layout.x + (CARD_WIDTH / 2);
            const endY = node.layout.y;

            node.prerequisites.forEach(prereqId => {
                const prereq = nodeMap.get(prereqId);
                if (prereq && prereq.layout) {
                    const startX = prereq.layout.x + (CARD_WIDTH / 2);
                    const startY = prereq.layout.y + CARD_HEIGHT;

                    const midY = (startY + endY) / 2;

                    // Midpoint-based control points ensure a smooth S-curve without looping
                    const d = `M ${startX},${startY} C ${startX},${midY} ${endX},${midY} ${endX},${endY}`;
                    edgeList.push({
                        id: `${prereqId}-${node.node_id}`,
                        d,
                        gradient: `url(#edge-gradient-${prereqId})`
                    });
                }
            });
        });

        return edgeList;
    }, [data]);

    return (
        <div style={{
            width: '100%',
            height: '100%',
            overflow: 'auto',
            position: 'relative',
            background: 'linear-gradient(180deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)',
            borderRadius: '16px',
        }}>
            {/* Ambient Background Effects */}
            <div style={{
                position: 'absolute',
                top: '10%',
                left: '20%',
                width: '400px',
                height: '400px',
                background: 'radial-gradient(circle, rgba(102, 126, 234, 0.15) 0%, transparent 70%)',
                pointerEvents: 'none',
                filter: 'blur(60px)',
            }} />
            <div style={{
                position: 'absolute',
                bottom: '20%',
                right: '10%',
                width: '300px',
                height: '300px',
                background: 'radial-gradient(circle, rgba(245, 87, 108, 0.12) 0%, transparent 70%)',
                pointerEvents: 'none',
                filter: 'blur(60px)',
            }} />

            <div style={{ width: contentSize.width, height: contentSize.height, position: 'relative', padding: '40px' }}>

                {/* Layer 1: SVG Edges with Gradients */}
                <svg width="100%" height="100%" style={{ position: 'absolute', top: 0, left: 0, pointerEvents: 'none', overflow: 'visible' }}>
                    <defs>
                        <linearGradient id="edge-gradient-default" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#667eea" stopOpacity="0.8" />
                            <stop offset="100%" stopColor="#4facfe" stopOpacity="0.4" />
                        </linearGradient>
                        <filter id="glow">
                            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                            <feMerge>
                                <feMergeNode in="coloredBlur" />
                                <feMergeNode in="SourceGraphic" />
                            </feMerge>
                        </filter>
                        <marker
                            id="arrowhead"
                            markerWidth="10"
                            markerHeight="7"
                            refX="9"
                            refY="3.5"
                            orient="auto"
                        >
                            <polygon points="0 0, 10 3.5, 0 7" fill="#4facfe" fillOpacity="0.6" />
                        </marker>
                    </defs>
                    {edges.map(edge => (
                        <g key={edge.id}>
                            {/* Glow effect line */}
                            <path
                                d={edge.d}
                                stroke="url(#edge-gradient-default)"
                                strokeWidth="3"
                                fill="none"
                                filter="url(#glow)"
                                strokeLinecap="round"
                                opacity="0.6"
                            />
                            {/* Animated dash line */}
                            <path
                                d={edge.d}
                                stroke="#a5b4fc"
                                strokeWidth="2"
                                fill="none"
                                strokeDasharray="8 8"
                                markerEnd="url(#arrowhead)"
                                style={{
                                    animation: 'dash 30s linear infinite',
                                    opacity: 0.8
                                }}
                            />
                        </g>
                    ))}
                    <style>
                        {`
                            @keyframes dash {
                                to {
                                    stroke-dashoffset: -1000;
                                }
                            }
                        `}
                    </style>
                </svg>

                {/* Layer 2: Skill Nodes */}
                {data.nodes.map(node => {
                    const colors = getCategoryColors(node.category);
                    return (
                        <div
                            key={node.node_id}
                            onClick={() => onNodeSelect(node.node_id)}
                            style={{
                                position: 'absolute',
                                width: `${CARD_WIDTH}px`,
                                height: `${CARD_HEIGHT}px`,
                                transform: `translate(${node.layout?.x ?? 0}px, ${node.layout?.y ?? 0}px)`,
                                background: 'linear-gradient(145deg, rgba(30, 41, 59, 0.9) 0%, rgba(15, 23, 42, 0.95) 100%)',
                                backdropFilter: 'blur(20px)',
                                borderRadius: '16px',
                                border: `1px solid rgba(255, 255, 255, 0.1)`,
                                padding: '20px',
                                boxShadow: `0 8px 32px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.1)`,
                                cursor: 'pointer',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'space-between',
                                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                overflow: 'hidden',
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = `translate(${node.layout?.x ?? 0}px, ${(node.layout?.y ?? 0) - 8}px) scale(1.02)`;
                                e.currentTarget.style.boxShadow = `0 20px 40px rgba(0, 0, 0, 0.5), 0 0 60px ${colors.glow}, inset 0 1px 0 rgba(255, 255, 255, 0.15)`;
                                e.currentTarget.style.borderColor = colors.border;
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = `translate(${node.layout?.x ?? 0}px, ${node.layout?.y ?? 0}px) scale(1)`;
                                e.currentTarget.style.boxShadow = `0 8px 32px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.1)`;
                                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                            }}
                        >
                            {/* Gradient accent line at top */}
                            <div style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                right: 0,
                                height: '3px',
                                background: colors.gradient,
                                borderRadius: '16px 16px 0 0',
                            }} />

                            <div>
                                <div style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    fontSize: '11px',
                                    fontWeight: 700,
                                    color: colors.badge,
                                    marginBottom: '10px',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.1em',
                                    padding: '4px 10px',
                                    background: `${colors.badge}15`,
                                    borderRadius: '20px',
                                }}>
                                    <span style={{
                                        width: '6px',
                                        height: '6px',
                                        borderRadius: '50%',
                                        background: colors.badge,
                                        marginRight: '6px',
                                        boxShadow: `0 0 8px ${colors.badge}`,
                                    }} />
                                    {node.category}
                                </div>
                                <div style={{
                                    fontWeight: 700,
                                    fontSize: '17px',
                                    color: '#f8fafc',
                                    lineHeight: 1.3,
                                    textShadow: '0 2px 4px rgba(0,0,0,0.3)',
                                }}>
                                    {node.title}
                                </div>
                            </div>

                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                fontSize: '13px',
                                color: '#94a3b8',
                                fontWeight: 500,
                            }}>
                                <span style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    width: '24px',
                                    height: '24px',
                                    borderRadius: '6px',
                                    background: 'rgba(148, 163, 184, 0.1)',
                                    marginRight: '8px',
                                    fontSize: '14px',
                                }}>⏱</span>
                                {node.estimated_time}
                            </div>
                        </div>
                    );
                })}

            </div>
        </div>
    );
};
