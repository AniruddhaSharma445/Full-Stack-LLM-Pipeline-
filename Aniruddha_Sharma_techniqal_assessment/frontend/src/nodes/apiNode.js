import { useState } from 'react';
import { BaseNode, fieldLabel } from './BaseNode';
import { useStore } from '../store';

export const ApiNode = ({ id, data }) => {
    const [method, setMethod] = useState(data?.method || 'GET');
    const [url, setUrl] = useState(data?.url || 'https://api.example.com/{{endpoint}}');
    const updateNodeField = useStore(s => s.updateNodeField);
    const methodColors = { GET: '#34d399', POST: '#60a5fa', PUT: '#fbbf24', DELETE: '#f87171' };

    return (
        <BaseNode id={id} label="API Call" emoji="🌐" accentColor="#a78bfa" bgColor="#221a3a"
            inputHandles={[{ id: `${id}-body`, label: 'body' }, { id: `${id}-headers`, label: 'headers', top: '60%' }]}
            outputHandles={[{ id: `${id}-response`, label: 'response' }, { id: `${id}-status`, label: 'status', top: '65%' }]}>
            <div style={{ display: 'flex', gap: 6, marginBottom: 8 }}>
                <div style={{ flex: '0 0 80px' }}>
                    <span style={fieldLabel}>Method</span>
                    <select value={method} onChange={e => { setMethod(e.target.value); updateNodeField(id, 'method', e.target.value); }}
                        style={{ width: '100%', color: methodColors[method] || 'var(--text)' }}>
                        <option>GET</option><option>POST</option><option>PUT</option><option>DELETE</option><option>PATCH</option>
                    </select>
                </div>
                <div style={{ flex: 1 }}>
                    <span style={fieldLabel}>URL</span>
                    <input type="text" value={url} onChange={e => { setUrl(e.target.value); updateNodeField(id, 'url', e.target.value); }} style={{ width: '100%' }} />
                </div>
            </div>
        </BaseNode>
    );
};
