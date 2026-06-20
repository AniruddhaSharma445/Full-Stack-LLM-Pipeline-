import { useStore } from './store';

export const ResultPanel = () => {
    const pipelineResult = useStore((state) => state.pipelineResult);
    const submitError = useStore((state) => state.submitError);
    const isSubmitting = useStore((state) => state.isSubmitting);
    const clearResult = useStore((state) => state.clearResult);

    if (!pipelineResult && !submitError && !isSubmitting) return null;

    return (
        <div style={{ position: 'absolute', top: 16, right: 16, width: 340, maxHeight: 'calc(100% - 32px)', background: '#111318', border: `1px solid ${submitError ? '#ff6584' : '#5ec97a'}`, borderRadius: 10, boxShadow: '0 8px 32px rgba(0,0,0,0.6)', zIndex: 100, overflow: 'hidden', display: 'flex', flexDirection: 'column', fontFamily: 'monospace' }}>
            <div style={{ padding: '10px 14px', borderBottom: '1px solid #2a2d3a', background: '#1a1d26', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 700, fontSize: 13, color: submitError ? '#ff6584' : '#5ec97a' }}>
                    {isSubmitting ? '⚙️ Running...' : submitError ? '❌ Error' : '✅ Result'}
                </span>
                {!isSubmitting && <button onClick={clearResult} style={{ background: 'none', border: 'none', color: '#555870', cursor: 'pointer', fontSize: 18, lineHeight: 1 }}>×</button>}
            </div>
            <div style={{ padding: 14, overflowY: 'auto' }}>
                {submitError && <div style={{ color: '#ff6584', fontSize: 12 }}>{submitError}</div>}
                {pipelineResult && !submitError && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                        <div style={{ background: pipelineResult.is_dag ? 'rgba(94,201,122,0.1)' : 'rgba(255,101,132,0.1)', border: `1px solid ${pipelineResult.is_dag ? '#5ec97a' : '#ff6584'}`, borderRadius: 6, padding: '8px 12px' }}>
                            <div style={{ fontSize: 11, fontWeight: 700, color: pipelineResult.is_dag ? '#5ec97a' : '#ff6584' }}>{pipelineResult.is_dag ? '✓ Valid DAG' : '✗ Cycle detected'}</div>
                            <div style={{ fontSize: 11, color: '#9499b0', marginTop: 2 }}>{pipelineResult.num_nodes} nodes · {pipelineResult.num_edges} edges</div>
                        </div>
                        {pipelineResult.llm_outputs && Object.entries(pipelineResult.llm_outputs).map(([nodeId, output]) => (
                            <div key={nodeId} style={{ background: '#1a1d26', borderRadius: 6, padding: '8px 12px', border: '1px solid #2a2d3a' }}>
                                <div style={{ fontSize: 10, color: '#9b7fe8', marginBottom: 4 }}>{nodeId}</div>
                                <div style={{ fontSize: 12, color: '#e8eaf0', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>{output}</div>
                            </div>
                        ))}
                        {pipelineResult.execution_order?.length > 0 && (
                            <div>
                                <div style={{ fontSize: 10, color: '#555870', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>Execution Order</div>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                                    {pipelineResult.execution_order.map((n, i) => (
                                        <span key={n} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                                            <span style={{ background: '#1a1d26', border: '1px solid #2a2d3a', borderRadius: 4, padding: '2px 8px', fontSize: 10, color: '#9499b0' }}>{n}</span>
                                            {i < pipelineResult.execution_order.length - 1 && <span style={{ color: '#6c63ff', fontSize: 10 }}>→</span>}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                        {pipelineResult.warnings?.map((w, i) => (
                            <div key={i} style={{ fontSize: 11, color: '#f0b429' }}>⚠ {w}</div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};
