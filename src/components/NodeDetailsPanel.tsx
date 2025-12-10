import React from 'react';
import type { SkillNode } from '../schema';

interface Props {
    node: SkillNode;
    onClose: () => void;
}

// Resource type icons and colors
const getResourceStyle = (type: string) => {
    const styles: Record<string, { icon: string; bgColor: string; textColor: string }> = {
        'video': { icon: '▶️', bgColor: 'rgba(239, 68, 68, 0.15)', textColor: '#f87171' },
        'article': { icon: '📄', bgColor: 'rgba(59, 130, 246, 0.15)', textColor: '#60a5fa' },
        'course': { icon: '🎓', bgColor: 'rgba(168, 85, 247, 0.15)', textColor: '#a78bfa' },
        'tutorial': { icon: '💡', bgColor: 'rgba(234, 179, 8, 0.15)', textColor: '#fbbf24' },
        'documentation': { icon: '📚', bgColor: 'rgba(34, 197, 94, 0.15)', textColor: '#4ade80' },
        'default': { icon: '🔗', bgColor: 'rgba(148, 163, 184, 0.15)', textColor: '#94a3b8' }
    };
    return styles[type.toLowerCase()] || styles['default'];
};

export const NodeDetailsPanel: React.FC<Props> = ({ node, onClose }) => {
    return (
        <>
            {/* Backdrop overlay */}
            <div
                onClick={onClose}
                style={{
                    position: 'fixed',
                    inset: 0,
                    background: 'rgba(0, 0, 0, 0.5)',
                    backdropFilter: 'blur(4px)',
                    zIndex: 999,
                    animation: 'fadeIn 0.3s ease-out',
                }}
            />

            {/* Panel */}
            <div style={{
                position: 'fixed',
                top: 0,
                right: 0,
                bottom: 0,
                width: '450px',
                background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.98) 0%, rgba(30, 41, 59, 0.98) 100%)',
                backdropFilter: 'blur(24px)',
                boxShadow: '-20px 0 60px rgba(0, 0, 0, 0.5), inset 1px 0 0 rgba(255, 255, 255, 0.1)',
                zIndex: 1000,
                padding: '0',
                overflowY: 'auto',
                display: 'flex',
                flexDirection: 'column',
                animation: 'slideIn 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
            }}>

                {/* Header with gradient background */}
                <div style={{
                    position: 'relative',
                    padding: '32px 28px 24px',
                    background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.2) 0%, rgba(245, 87, 108, 0.1) 100%)',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                }}>
                    {/* Decorative gradient orb */}
                    <div style={{
                        position: 'absolute',
                        top: '-50px',
                        right: '-50px',
                        width: '200px',
                        height: '200px',
                        background: 'radial-gradient(circle, rgba(102, 126, 234, 0.3) 0%, transparent 70%)',
                        filter: 'blur(40px)',
                        pointerEvents: 'none',
                    }} />

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', position: 'relative' }}>
                        <div style={{ flex: 1 }}>
                            <span style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                fontSize: '11px',
                                textTransform: 'uppercase',
                                fontWeight: 700,
                                color: '#667eea',
                                letterSpacing: '0.12em',
                                marginBottom: '12px',
                                padding: '6px 12px',
                                background: 'rgba(102, 126, 234, 0.15)',
                                borderRadius: '20px',
                            }}>
                                <span style={{
                                    width: '6px',
                                    height: '6px',
                                    borderRadius: '50%',
                                    background: '#667eea',
                                    marginRight: '8px',
                                    boxShadow: '0 0 10px #667eea',
                                }} />
                                {node.category}
                            </span>
                            <h2 style={{
                                margin: 0,
                                fontSize: '26px',
                                fontWeight: 700,
                                color: '#f8fafc',
                                lineHeight: 1.3,
                                textShadow: '0 2px 8px rgba(0,0,0,0.3)',
                            }}>
                                {node.title}
                            </h2>
                        </div>

                        <button
                            onClick={onClose}
                            style={{
                                background: 'rgba(255, 255, 255, 0.08)',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                                borderRadius: '12px',
                                fontSize: '18px',
                                color: '#94a3b8',
                                cursor: 'pointer',
                                padding: '10px 12px',
                                transition: 'all 0.2s ease',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.background = 'rgba(239, 68, 68, 0.2)';
                                e.currentTarget.style.color = '#f87171';
                                e.currentTarget.style.borderColor = 'rgba(239, 68, 68, 0.3)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
                                e.currentTarget.style.color = '#94a3b8';
                                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                            }}
                        >
                            ✕
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div style={{ padding: '28px', flex: 1 }}>

                    {/* Description Card */}
                    <div style={{
                        background: 'rgba(255, 255, 255, 0.03)',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        borderRadius: '16px',
                        padding: '20px',
                        marginBottom: '24px',
                    }}>
                        <p style={{
                            lineHeight: 1.7,
                            color: '#cbd5e1',
                            fontSize: '15px',
                            margin: 0,
                        }}>
                            {node.description}
                        </p>

                        <div style={{
                            marginTop: '20px',
                            paddingTop: '16px',
                            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                            display: 'flex',
                            alignItems: 'center',
                        }}>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: '40px',
                                height: '40px',
                                borderRadius: '12px',
                                background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.2) 0%, rgba(79, 172, 254, 0.2) 100%)',
                                marginRight: '14px',
                                fontSize: '18px',
                            }}>
                                ⏱
                            </div>
                            <div>
                                <div style={{ fontSize: '12px', color: '#64748b', fontWeight: 500, marginBottom: '2px' }}>
                                    Estimated Time
                                </div>
                                <div style={{ fontSize: '16px', color: '#f8fafc', fontWeight: 600 }}>
                                    {node.estimated_time}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Resources Section */}
                    <div>
                        <h3 style={{
                            fontSize: '14px',
                            fontWeight: 700,
                            color: '#94a3b8',
                            textTransform: 'uppercase',
                            letterSpacing: '0.1em',
                            marginBottom: '16px',
                            display: 'flex',
                            alignItems: 'center',
                        }}>
                            <span style={{
                                width: '4px',
                                height: '20px',
                                background: 'linear-gradient(180deg, #667eea 0%, #4facfe 100%)',
                                borderRadius: '2px',
                                marginRight: '12px',
                            }} />
                            Learning Resources
                            <span style={{
                                marginLeft: '12px',
                                background: 'rgba(102, 126, 234, 0.2)',
                                color: '#667eea',
                                padding: '2px 10px',
                                borderRadius: '10px',
                                fontSize: '12px',
                                fontWeight: 600,
                            }}>
                                {node.content_resources.length}
                            </span>
                        </h3>

                        {node.content_resources.length === 0 ? (
                            <div style={{
                                textAlign: 'center',
                                padding: '40px 20px',
                                background: 'rgba(255, 255, 255, 0.02)',
                                borderRadius: '16px',
                                border: '1px dashed rgba(255, 255, 255, 0.1)',
                            }}>
                                <div style={{ fontSize: '40px', marginBottom: '12px', opacity: 0.5 }}>📭</div>
                                <p style={{ color: '#64748b', margin: 0, fontSize: '14px' }}>No resources attached yet</p>
                            </div>
                        ) : (
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                                {node.content_resources.map((res, index) => {
                                    const style = getResourceStyle(res.type);
                                    return (
                                        <li key={res.id} style={{ marginBottom: '12px' }}>
                                            <a
                                                href={res.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                style={{
                                                    display: 'block',
                                                    textDecoration: 'none',
                                                    padding: '18px',
                                                    borderRadius: '14px',
                                                    border: '1px solid rgba(255, 255, 255, 0.08)',
                                                    background: 'rgba(255, 255, 255, 0.02)',
                                                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                                    position: 'relative',
                                                    overflow: 'hidden',
                                                }}
                                                onMouseEnter={(e) => {
                                                    e.currentTarget.style.borderColor = 'rgba(102, 126, 234, 0.4)';
                                                    e.currentTarget.style.background = 'rgba(102, 126, 234, 0.08)';
                                                    e.currentTarget.style.transform = 'translateX(4px)';
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                                                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)';
                                                    e.currentTarget.style.transform = 'translateX(0)';
                                                }}
                                            >
                                                {/* Number indicator */}
                                                <div style={{
                                                    position: 'absolute',
                                                    top: '18px',
                                                    right: '18px',
                                                    width: '24px',
                                                    height: '24px',
                                                    borderRadius: '8px',
                                                    background: 'rgba(255, 255, 255, 0.05)',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    fontSize: '11px',
                                                    color: '#64748b',
                                                    fontWeight: 600,
                                                }}>
                                                    {index + 1}
                                                </div>

                                                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '10px', gap: '10px' }}>
                                                    <span style={{
                                                        fontSize: '11px',
                                                        fontWeight: 700,
                                                        padding: '4px 10px',
                                                        borderRadius: '8px',
                                                        background: style.bgColor,
                                                        color: style.textColor,
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        gap: '4px',
                                                    }}>
                                                        <span>{style.icon}</span>
                                                        {res.type.toUpperCase()}
                                                    </span>
                                                    <span style={{ fontSize: '12px', color: '#64748b' }}>{res.platform}</span>
                                                    <span style={{ fontSize: '12px', color: '#475569' }}>•</span>
                                                    <span style={{ fontSize: '12px', color: '#64748b' }}>{res.duration}</span>
                                                </div>

                                                <div style={{
                                                    color: '#e2e8f0',
                                                    fontWeight: 600,
                                                    fontSize: '15px',
                                                    marginBottom: '6px',
                                                }}>
                                                    {res.title}
                                                </div>

                                                <div style={{
                                                    fontSize: '12px',
                                                    color: '#64748b',
                                                    whiteSpace: 'nowrap',
                                                    overflow: 'hidden',
                                                    textOverflow: 'ellipsis',
                                                    maxWidth: '90%',
                                                }}>
                                                    {res.url}
                                                </div>
                                            </a>
                                        </li>
                                    );
                                })}
                            </ul>
                        )}
                    </div>
                </div>
            </div>

            {/* Animations */}
            <style>{`
                @keyframes slideIn {
                    from {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
            `}</style>
        </>
    );
};
