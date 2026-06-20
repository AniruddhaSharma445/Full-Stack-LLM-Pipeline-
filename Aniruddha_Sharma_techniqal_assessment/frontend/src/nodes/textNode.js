import { useState, useRef, useEffect } from 'react';
import { Handle, Position } from 'reactflow';
import { useStore } from '../store';

export const TextNode = ({ id, data }) => {
    const [currText, setCurrText] = useState(data?.text || '{{input}}');
    const updateNodeField = useStore(s => s.updateNodeField);
    const textRef = useRef(null);

    useEffect(() => {
        if (textRef.current) {
            textRef.current.style.height = 'auto';
            textRef.current.style.height = textRef.current.scrollHeight + 'px';
        }
    }, [currText]);

    const handleChange = (e) => {
        setCurrText(e.target.value);
        updateNodeField(id, 'text', e.target.value);
    };

    const vars = [...new Set([...currText.matchAll(/\{\{(\w+)\}\}/g)].map(m => m[1]))];
    const dynWidth = Math.max(240, currText.length * 8);

    return (
        <div style={{
            background: 'var(--node-text)', border: '1px solid var(--node-text-accent)',
            borderRadius: 'var(--radius)', padding: '12px', width: dynWidth,
            boxShadow: '0 0 20px rgba(232,149,92,0.15)', fontFamily: 'var(--font-mono)', position: 'relative',
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10, paddingBottom: 8, borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                <span style={{ fontSize: 14 }}>📝</span>
                <span style={{ fontWeight: 700, fontSize: 12, color: 'var(--node-text-accent)', fontFamily: 'var(--font-display)' }}>TEXT / PROMPT</span>
            </div>
            <div>
                <span style={{ fontSize: 10, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 3, display: 'block' }}>
                    Template — use <span style={{ color: 'var(--node-text-accent)' }}>{'{{var}}'}</span>
                </span>
                <textarea ref={textRef} value={currText} onChange={handleChange} rows={3}
                    style={{ width: '100%', resize: 'none', lineHeight: 1.5, fontFamily: 'var(--font-mono)', overflow: 'hidden' }} />
            </div>
            {vars.length > 0 && (
                <div style={{ marginTop: 8, display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                    {vars.map(v => (
                        <span key={v} style={{ background: 'rgba(232,149,92,0.2)', color: 'var(--node-text-accent)', borderRadius: 4, padding: '2px 6px', fontSize: 10 }}>
                            {'{{' + v + '}}'}
                        </span>
                    ))}
                </div>
            )}
            {vars.map((variable, index) => (
                <Handle key={variable} type="target" position={Position.Left}
                    id={`${id}-${variable}`}
                    style={{ background: 'var(--node-text-accent)', borderColor: 'var(--bg)', top: `${40 + index * 28}px`, width: 10, height: 10 }}>
                    <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', fontSize: 9, color: 'var(--node-text-accent)', whiteSpace: 'nowrap', pointerEvents: 'none' }}>
                        {variable}
                    </span>
                </Handle>
            ))}
            <Handle type="source" position={Position.Right} id={`${id}-output`}
                style={{ background: 'var(--node-text-accent)', borderColor: 'var(--bg)' }} />
        </div>
    );
};
