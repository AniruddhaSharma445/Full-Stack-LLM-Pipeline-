export const DraggableNode = ({ type, label, emoji, color }) => {
    const onDragStart = (event) => {
        event.dataTransfer.setData('application/reactflow', JSON.stringify({ nodeType: type }));
        event.dataTransfer.effectAllowed = 'move';
    };
    return (
        <div
            draggable
            onDragStart={onDragStart}
            style={{ cursor: 'grab', padding: '5px 10px', display: 'flex', alignItems: 'center', gap: 5, borderRadius: 6, background: '#1a1d26', border: '1px solid #2a2d3a', userSelect: 'none' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = color; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = '#2a2d3a'; }}
        >
            <span style={{ fontSize: 12 }}>{emoji}</span>
            <span style={{ color: color, fontSize: 11, fontWeight: 600 }}>{label}</span>
        </div>
    );
};
