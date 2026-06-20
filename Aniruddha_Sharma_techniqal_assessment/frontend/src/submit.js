import { useStore } from './store';

export const SubmitButton = () => {
    const nodes = useStore((state) => state.nodes);
    const edges = useStore((state) => state.edges);
    const apiKey = useStore((state) => state.apiKey);
    const isSubmitting = useStore((state) => state.isSubmitting);
    const setIsSubmitting = useStore((state) => state.setIsSubmitting);
    const setPipelineResult = useStore((state) => state.setPipelineResult);
    const setSubmitError = useStore((state) => state.setSubmitError);
    const clearResult = useStore((state) => state.clearResult);

    const handleSubmit = async () => {
        clearResult();
        if (!apiKey) { setSubmitError('Please enter your OpenAI API key.'); return; }
        if (nodes.length === 0) { setSubmitError('Pipeline is empty.'); return; }
        setIsSubmitting(true);
        try {
            const response = await fetch('http://localhost:8000/pipelines/parse', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nodes, edges, api_key: apiKey }),
            });
            if (!response.ok) { const err = await response.json(); throw new Error(err.detail || 'Backend error'); }
            const data = await response.json();
            setPipelineResult(data);
        } catch (e) {
            setSubmitError(e.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div style={{ background: '#111318', borderTop: '1px solid #2a2d3a', padding: '12px 20px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
            <span style={{ fontSize: 11, color: '#555870' }}>{nodes.length} nodes · {edges.length} edges</span>
            <button onClick={handleSubmit} disabled={isSubmitting} style={{
                background: isSubmitting ? '#1a1d26' : 'linear-gradient(135deg, #6c63ff, #ff6584)',
                color: '#e8eaf0', border: 'none', borderRadius: 6, padding: '9px 28px',
                fontWeight: 700, fontSize: 13, cursor: isSubmitting ? 'not-allowed' : 'pointer',
            }}>
                {isSubmitting ? '⚙️ Running...' : '▶ Run Pipeline'}
            </button>
        </div>
    );
};
