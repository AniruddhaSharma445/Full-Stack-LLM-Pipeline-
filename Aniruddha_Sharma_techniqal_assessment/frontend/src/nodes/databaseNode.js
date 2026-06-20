import { useState } from 'react';
import { BaseNode, fieldLabel } from './BaseNode';
import { useStore } from '../store';

export const DatabaseNode = ({ id, data }) => {
    const [dbType, setDbType] = useState(data?.dbType || 'PostgreSQL');
    const [query, setQuery] = useState(data?.query || 'SELECT * FROM table WHERE id = {{id}}');
    const updateNodeField = useStore(s => s.updateNodeField);

    return (
        <BaseNode id={id} label="Database" emoji="🗄️" accentColor="#34d399" bgColor="#1a2e28"
            inputHandles={[{ id: `${id}-params`, label: 'params' }]}
            outputHandles={[{ id: `${id}-result`, label: 'result' }, { id: `${id}-error`, label: 'error', top: '65%' }]}>
            <div style={{ marginBottom: 8 }}>
                <span style={fieldLabel}>Database</span>
                <select value={dbType} onChange={e => { setDbType(e.target.value); updateNodeField(id, 'dbType', e.target.value); }} style={{ width: '100%' }}>
                    <option>PostgreSQL</option><option>MySQL</option><option>SQLite</option><option>MongoDB</option>
                </select>
            </div>
            <div>
                <span style={fieldLabel}>Query</span>
                <textarea value={query} rows={3}
                    onChange={e => { setQuery(e.target.value); updateNodeField(id, 'query', e.target.value); }}
                    style={{ width: '100%', resize: 'vertical', fontFamily: 'var(--font-mono)' }} />
            </div>
        </BaseNode>
    );
};
