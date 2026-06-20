import { useState } from 'react';
import { BaseNode, fieldLabel } from './BaseNode';
import { useStore } from '../store';

export const ImageNode = ({ id, data }) => {
    const [size, setSize] = useState(data?.size || '1024x1024');
    const [quality, setQuality] = useState(data?.quality || 'standard');
    const [style, setStyle] = useState(data?.style || 'vivid');
    const updateNodeField = useStore(s => s.updateNodeField);

    return (
        <BaseNode id={id} label="Image Gen" emoji="🖼️" accentColor="#f472b6" bgColor="#2a1a2e"
            inputHandles={[{ id: `${id}-prompt`, label: 'prompt' }]}
            outputHandles={[{ id: `${id}-url`, label: 'image url' }]}>
            <div style={{ marginBottom: 8 }}>
                <span style={fieldLabel}>Model</span>
                <select style={{ width: '100%' }} defaultValue="dall-e-3">
                    <option value="dall-e-3">DALL·E 3</option>
                    <option value="dall-e-2">DALL·E 2</option>
                </select>
            </div>
            <div style={{ display: 'flex', gap: 6, marginBottom: 8 }}>
                <div style={{ flex: 1 }}>
                    <span style={fieldLabel}>Size</span>
                    <select value={size} onChange={e => { setSize(e.target.value); updateNodeField(id, 'size', e.target.value); }} style={{ width: '100%' }}>
                        <option>1024x1024</option><option>1792x1024</option><option>1024x1792</option><option>512x512</option>
                    </select>
                </div>
                <div style={{ flex: 1 }}>
                    <span style={fieldLabel}>Quality</span>
                    <select value={quality} onChange={e => { setQuality(e.target.value); updateNodeField(id, 'quality', e.target.value); }} style={{ width: '100%' }}>
                        <option>standard</option><option>hd</option>
                    </select>
                </div>
            </div>
            <div>
                <span style={fieldLabel}>Style</span>
                <select value={style} onChange={e => { setStyle(e.target.value); updateNodeField(id, 'style', e.target.value); }} style={{ width: '100%' }}>
                    <option>vivid</option><option>natural</option>
                </select>
            </div>
        </BaseNode>
    );
};
