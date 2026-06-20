import { useState } from 'react';
import { BaseNode, fieldLabel } from './BaseNode';
import { useStore } from '../store';

export const InputNode = ({ id, data }) => {
    const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
    const [inputType, setInputType] = useState(data?.inputType || 'Text');
    const updateNodeField = useStore(s => s.updateNodeField);

    const handleNameChange = (e) => {
        setCurrName(e.target.value);
        updateNodeField(id, 'inputName', e.target.value);
    };
    const handleTypeChange = (e) => {
        setInputType(e.target.value);
        updateNodeField(id, 'inputType', e.target.value);
    };

    return (
        <BaseNode id={id} label="Input" emoji="📥"
            accentColor="var(--node-input-accent)" bgColor="var(--node-input)"
            outputHandles={[{ id: `${id}-value`, label: 'value' }]}>
            <div style={{ marginBottom: 8 }}>
                <span style={fieldLabel}>Variable Name</span>
                <input type="text" value={currName} onChange={handleNameChange} style={{ width: '100%' }} />
            </div>
            <div>
                <span style={fieldLabel}>Type</span>
                <select value={inputType} onChange={handleTypeChange} style={{ width: '100%' }}>
                    <option value="Text">Text</option>
                    <option value="File">File</option>
                </select>
            </div>
        </BaseNode>
    );
};
