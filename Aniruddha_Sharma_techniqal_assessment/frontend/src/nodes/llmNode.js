import { useState } from 'react';
import { BaseNode, fieldLabel } from './BaseNode';
import { useStore } from '../store';

export const LLMNode = ({ id, data }) => {
    const [model, setModel] = useState(data?.model || 'gpt-4o-mini');
    const [temperature, setTemperature] = useState(data?.temperature ?? 0.7);
    const updateNodeField = useStore(s => s.updateNodeField);

    const handleModelChange = (e) => {
        setModel(e.target.value);
        updateNodeField(id, 'model', e.target.value);
    };
    const handleTempChange = (e) => {
        const val = parseFloat(e.target.value);
        setTemperature(val);
        updateNodeField(id, 'temperature', val);
    };

    return (
        <BaseNode id={id} label="LLM" emoji="🤖"
            accentColor="var(--node-llm-accent)" bgColor="var(--node-llm)"
            inputHandles={[
                { id: `${id}-system`, label: 'system' },
                { id: `${id}-prompt`, label: 'prompt', top: '62%' },
            ]}
            outputHandles={[{ id: `${id}-response`, label: 'response' }]}>
            <div style={{ marginBottom: 8 }}>
                <span style={fieldLabel}>Model</span>
                <select value={model} onChange={handleModelChange} style={{ width: '100%' }}>
                    <option value="gpt-4o-mini">gpt-4o-mini</option>
                    <option value="gpt-4o">gpt-4o</option>
                    <option value="gpt-3.5-turbo">gpt-3.5-turbo</option>
                    <option value="gpt-4-turbo">gpt-4-turbo</option>
                </select>
            </div>
            <div>
                <span style={fieldLabel}>Temperature: <span style={{ color: 'var(--node-llm-accent)' }}>{temperature}</span></span>
                <input type="range" min="0" max="2" step="0.1" value={temperature} onChange={handleTempChange}
                    style={{ width: '100%', cursor: 'pointer', accentColor: 'var(--node-llm-accent)' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 9, color: 'var(--text-3)' }}>
                    <span>Precise</span><span>Creative</span>
                </div>
            </div>
        </BaseNode>
    );
};
