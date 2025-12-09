import React from 'react';
import type { SkillNode } from '../schema';

interface Props {
    node: SkillNode;
    onClose: () => void;
}

export const NodeDetailsPanel: React.FC<Props> = ({ node, onClose }) => {
    return (
        <div style={{
            position: 'fixed',
            top: 0,
            right: 0,
            bottom: 0,
            width: '400px',
            backgroundColor: 'white',
            boxShadow: '-4px 0 15px rgba(0,0,0,0.1)',
            zIndex: 1000,
            padding: '24px',
            overflowY: 'auto',
            borderLeft: '1px solid #e2e8f0',
            display: 'flex',
            flexDirection: 'column'
        }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '24px' }}>
                <div>
                    <span style={{
                        fontSize: '12px',
                        textTransform: 'uppercase',
                        fontWeight: 700,
                        color: '#64748b',
                        letterSpacing: '0.05em',
                        display: 'block',
                        marginBottom: '4px'
                    }}>
                        {node.category}
                    </span>
                    <h2 style={{ margin: 0, fontSize: '24px', color: '#0f172a' }}>{node.title}</h2>
                </div>
                <button
                    onClick={onClose}
                    style={{
                        background: 'none',
                        border: 'none',
                        fontSize: '24px',
                        color: '#94a3b8',
                        cursor: 'pointer',
                        padding: '4px 8px',
                    }}
                >
                    &times;
                </button>
            </div>

            {/* Description */}
            <div style={{ marginBottom: '32px' }}>
                <p style={{ lineHeight: '1.6', color: '#334155', fontSize: '16px' }}>{node.description}</p>
                <div style={{ marginTop: '16px', display: 'flex', alignItems: 'center', color: '#475569', fontSize: '14px', fontWeight: 500 }}>
                    <span style={{ marginRight: '8px' }}>⏱</span> Estimated Time: {node.estimated_time}
                </div>
            </div>

            {/* Resources */}
            <div>
                <h3 style={{ fontSize: '18px', marginBottom: '16px', color: '#0f172a', borderBottom: '1px solid #e2e8f0', paddingBottom: '8px' }}>
                    Learning Resources
                </h3>

                {node.content_resources.length === 0 ? (
                    <p style={{ color: '#94a3b8', fontStyle: 'italic' }}>No resources attached.</p>
                ) : (
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                        {node.content_resources.map(res => (
                            <li key={res.id} style={{ marginBottom: '16px' }}>
                                <a
                                    href={res.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{
                                        display: 'block',
                                        textDecoration: 'none',
                                        padding: '16px',
                                        borderRadius: '8px',
                                        border: '1px solid #e2e8f0',
                                        transition: 'all 0.2s ease',
                                        backgroundColor: '#fff'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.borderColor = '#3b82f6';
                                        e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(59, 130, 246, 0.1)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.borderColor = '#e2e8f0';
                                        e.currentTarget.style.boxShadow = 'none';
                                    }}
                                >
                                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                                        <span style={{
                                            fontSize: '12px',
                                            fontWeight: 700,
                                            padding: '2px 8px',
                                            borderRadius: '999px',
                                            backgroundColor: res.type === 'video' ? '#fee2e2' : '#dbeafe',
                                            color: res.type === 'video' ? '#991b1b' : '#1e40af',
                                            marginRight: '8px'
                                        }}>
                                            {res.type.toUpperCase()}
                                        </span>
                                        <span style={{ fontSize: '12px', color: '#64748b' }}>{res.platform}</span>
                                        <span style={{ fontSize: '12px', color: '#cbd5e1', margin: '0 6px' }}>•</span>
                                        <span style={{ fontSize: '12px', color: '#64748b' }}>{res.duration}</span>
                                    </div>
                                    <div style={{ color: '#2563eb', fontWeight: 600 }}>{res.title}</div>
                                    <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '4px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                        {res.url}
                                    </div>
                                </a>
                            </li>
                        ))}
                    </ul>
                )}
            </div>

        </div>
    );
};
