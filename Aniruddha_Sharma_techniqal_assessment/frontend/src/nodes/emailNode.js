import { useState } from 'react';
import { BaseNode, fieldLabel } from './BaseNode';
import { useStore } from '../store';

export const EmailNode = ({ id, data }) => {
    const [toEmail, setToEmail] = useState(data?.toEmail || '');
    const [subject, setSubject] = useState(data?.subject || 'Pipeline Result');
    const updateNodeField = useStore(s => s.updateNodeField);

    return (
        <BaseNode id={id} label="Email" emoji="📧" accentColor="#60a5fa" bgColor="#1e2a3a"
            inputHandles={[{ id: `${id}-body`, label: 'body' }]}
            outputHandles={[{ id: `${id}-status`, label: 'status' }]}>
            <div style={{ marginBottom: 8 }}>
                <span style={fieldLabel}>To</span>
                <input type="email" value={toEmail} placeholder="recipient@example.com"
                    onChange={e => { setToEmail(e.target.value); updateNodeField(id, 'toEmail', e.target.value); }}
                    style={{ width: '100%' }} />
            </div>
            <div>
                <span style={fieldLabel}>Subject</span>
                <input type="text" value={subject}
                    onChange={e => { setSubject(e.target.value); updateNodeField(id, 'subject', e.target.value); }}
                    style={{ width: '100%' }} />
            </div>
        </BaseNode>
    );
};
