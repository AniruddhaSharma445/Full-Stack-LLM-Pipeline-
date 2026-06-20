import { useState } from 'react';
import { BaseNode, fieldLabel } from './BaseNode';
import { useStore } from '../store';

export const OutputNode = ({ id, data }) => {
    const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
    const [outputType, setOutputType] = useState(data?.outputType || 'Text');
    const updateNodeField = useStore(s => s.updateNodeField);

    const handleNameChange = (e) => {
        setCurrName(e.target.value);
        updateNodeField(id, 'outputName', e.target.value);
    };
    const handleTypeChange = (e) => {
        setOutputType(e.target.value);
        updateNodeField(id, 'outputType', e.target.value);
    };

    return (
        <BaseNode id={id} label="Output" emoji="📤"
            accentColor="var(--node-output-accent)" bgColor="var(--node-output)"
            inputHandles={[{ id: `${id}-value`, label: 'value' }]}>
            <div style={{ marginBottom: 8 }}>
                <span style={fieldLabel}>Variable Name</span>
                <input type="text" value={currName} onChange={handleNameChange} style={{ width: '100%' }} />
            </div>
            <div>
                <span style={fieldLabel}>Type</span>
                <select value={outputType} onChange={handleTypeChange} style={{ width: '100%' }}>
                    <option value="Text">Text</option>
                    <option value="Image">Image</option>
                </select>
            </div>
        </BaseNode>
    );
};
