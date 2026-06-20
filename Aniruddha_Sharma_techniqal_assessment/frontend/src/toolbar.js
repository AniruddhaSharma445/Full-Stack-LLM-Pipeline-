import { useState } from 'react';
import { DraggableNode } from './draggableNode';
import { useStore } from './store';

const NODE_TYPES = [
    { type: 'customInput', label: 'Input',     emoji: '📥', color: '#4fa3e0' },
    { type: 'llm',         label: 'LLM',       emoji: '🤖', color: '#9b7fe8' },
    { type: 'customOutput',label: 'Output',    emoji: '📤', color: '#5ec97a' },
    { type: 'text',        label: 'Text',      emoji: '📝', color: '#e8955c' },
    { type: 'email',       label: 'Email',     emoji: '📧', color: '#60a5fa' },
    { type: 'database',    label: 'Database',  emoji: '🗄️', color: '#34d399' },
    { type: 'api',         label: 'API Call',  emoji: '🌐', color: '#a78bfa' },
    { type: 'filter',      label: 'Filter',    emoji: '🔍', color: '#fbbf24' },
    { type: 'image',       label: 'Image Gen', emoji: '🖼️', color: '#f472b6' },
];

export const PipelineToolbar = () => {
    const apiKey = useStore((state) => state.apiKey);
    const setApiKey = useStore((state) => state.setApiKey);
    const [showKey, setShowKey] = useState(false);

    return (
        <div style={{ background: '#111318', borderBottom: '1px solid #2a2d3a', padding: '10px 20px', display: 'flex', alignItems: 'center', gap: 16, flexShrink: 0, flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 28, height: 28, borderRadius: 6, background: 'linear-gradient(135deg, #6c63ff, #ff6584)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>⚡</div>
                <span style={{ fontWeight: 700, fontSize: 16, color: '#e8eaf0' }}>PipelineAI</span>
            </div>
            <div style={{ width: 1, height: 32, background: '#2a2d3a' }} />
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
                <span style={{ fontSize: 10, color: '#555870', textTransform: 'uppercase', letterSpacing: 1 }}>Nodes</span>
                {NODE_TYPES.map(n => <DraggableNode key={n.type} type={n.type} label={n.label} emoji={n.emoji} color={n.color} />)}
            </div>
            <div style={{ flex: 1 }} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 10, color: '#555870', textTransform: 'uppercase', letterSpacing: 1 }}>OpenAI Key</span>
                <input
                    type={showKey ? 'text' : 'password'}
                    value={apiKey}
                    onChange={e => setApiKey(e.target.value)}
                    placeholder="sk-..."
                    style={{ width: 180, background: '#0a0b0f', color: '#e8eaf0', border: '1px solid #2a2d3a', borderRadius: 6, padding: '4px 8px', fontFamily: 'monospace', fontSize: 11 }}
                />
                <button onClick={() => setShowKey(!showKey)} style={{ background: 'none', border: 'none', color: '#555870', cursor: 'pointer', fontSize: 11 }}>{showKey ? '🙈' : '👁️'}</button>
            </div>
        </div>
    );
};
