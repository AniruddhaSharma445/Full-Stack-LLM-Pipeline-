import { Handle, Position } from 'reactflow';

export const fieldLabel = {
    fontSize: 10, color: 'var(--text-3)',
    textTransform: 'uppercase', letterSpacing: '0.8px',
    marginBottom: 3, display: 'block',
};

export const BaseNode = ({ id, label, emoji, accentColor = 'var(--accent)', bgColor = 'var(--bg-3)', inputHandles = [], outputHandles = [], children, minWidth = 220 }) => {
    return (
        <div style={{
            background: bgColor,
            border: `1px solid ${accentColor}`,
            borderRadius: 10,
            padding: 12,
            minWidth,
            fontFamily: 'monospace',
            position: 'relative',
            boxSizing: 'border-box',
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10, paddingBottom: 8, borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                <span>{emoji}</span>
                <span style={{ fontWeight: 700, fontSize: 12, color: accentColor }}>{label.toUpperCase()}</span>
            </div>

            {children}

            {inputHandles.map((h, i) => (
                <Handle
                    key={`in-${h.id}`}
                    type="target"
                    position={Position.Left}
                    id={h.id}
                    style={{ top: h.top || `${35 + i * 28}px`, background: accentColor, width: 10, height: 10 }}
                />
            ))}

            {outputHandles.map((h, i) => (
                <Handle
                    key={`out-${h.id}`}
                    type="source"
                    position={Position.Right}
                    id={h.id}
                    style={{ top: h.top || `${35 + i * 28}px`, background: accentColor, width: 10, height: 10 }}
                />
            ))}
        </div>
    );
};
