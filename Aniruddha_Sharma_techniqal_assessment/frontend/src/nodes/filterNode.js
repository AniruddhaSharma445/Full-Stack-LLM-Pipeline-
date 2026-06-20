import { useState } from 'react';
import { BaseNode, fieldLabel } from './BaseNode';
import { useStore } from '../store';

export const FilterNode = ({ id, data }) => {
    const [condition, setCondition] = useState(data?.condition || 'value.length > 0');
    const [filterType, setFilterType] = useState(data?.filterType || 'pass-through');
    const updateNodeField = useStore(s => s.updateNodeField);

    return (
        <BaseNode id={id} label="Filter" emoji="🔍" accentColor="#fbbf24" bgColor="#2a2310"
            inputHandles={[{ id: `${id}-data`, label: 'data' }]}
            outputHandles={[{ id: `${id}-true`, label: 'true ✓' }, { id: `${id}-false`, label: 'false ✗', top: '65%' }]}>
            <div style={{ marginBottom: 8 }}>
                <span style={fieldLabel}>Filter Type</span>
                <select value={filterType} onChange={e => { setFilterType(e.target.value); updateNodeField(id, 'filterType', e.target.value); }} style={{ width: '100%' }}>
                    <option value="pass-through">Pass-through</option>
                    <option value="block">Block on true</option>
                    <option value="transform">Transform</option>
                </select>
            </div>
            <div>
                <span style={fieldLabel}>Condition</span>
                <input type="text" value={condition} onChange={e => { setCondition(e.target.value); updateNodeField(id, 'condition', e.target.value); }}
                    placeholder="value.length > 0" style={{ width: '100%' }} />
            </div>
        </BaseNode>
    );
};
