import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';
import { ResultPanel } from './resultPanel';

function App() {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', width: '100vw', background: '#0a0b0f' }}>
            <PipelineToolbar />
            <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
                <PipelineUI />
                <ResultPanel />
            </div>
            <SubmitButton />
        </div>
    );
}

export default App;
