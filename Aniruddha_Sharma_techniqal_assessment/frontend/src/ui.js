import { useState, useRef, useCallback } from 'react';
import ReactFlow, { Controls, Background, MiniMap } from 'reactflow';
import { useStore } from './store';
import { InputNode } from './nodes/inputNode';
import { LLMNode } from './nodes/llmNode';
import { OutputNode } from './nodes/outputNode';
import { TextNode } from './nodes/textNode';
import { EmailNode } from './nodes/emailNode';
import { DatabaseNode } from './nodes/databaseNode';
import { ApiNode } from './nodes/apiNode';
import { FilterNode } from './nodes/filterNode';
import { ImageNode } from './nodes/imageNode';
import 'reactflow/dist/style.css';

const nodeTypes = {
    customInput: InputNode,
    llm: LLMNode,
    customOutput: OutputNode,
    text: TextNode,
    email: EmailNode,
    database: DatabaseNode,
    api: ApiNode,
    filter: FilterNode,
    image: ImageNode,
};

const proOptions = { hideAttribution: true };
const gridSize = 20;

export const PipelineUI = () => {
    const reactFlowWrapper = useRef(null);
    const [reactFlowInstance, setReactFlowInstance] = useState(null);

    const nodes = useStore((state) => state.nodes);
    const edges = useStore((state) => state.edges);
    const getNodeID = useStore((state) => state.getNodeID);
    const addNode = useStore((state) => state.addNode);
    const onNodesChange = useStore((state) => state.onNodesChange);
    const onEdgesChange = useStore((state) => state.onEdgesChange);
    const onConnect = useStore((state) => state.onConnect);

    const onDrop = useCallback((event) => {
        event.preventDefault();
        const bounds = reactFlowWrapper.current.getBoundingClientRect();
        const data = event.dataTransfer.getData('application/reactflow');
        if (!data) return;
        const { nodeType: type } = JSON.parse(data);
        if (!type) return;
        const position = reactFlowInstance.project({
            x: event.clientX - bounds.left,
            y: event.clientY - bounds.top,
        });
        const nodeID = getNodeID(type);
        addNode({ id: nodeID, type, position, data: { id: nodeID, nodeType: type } });
    }, [reactFlowInstance, getNodeID, addNode]);

    const onDragOver = useCallback((event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    return (
        <div ref={reactFlowWrapper} style={{ width: '100%', height: '100%' }}>
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onDrop={onDrop}
                onDragOver={onDragOver}
                onInit={setReactFlowInstance}
                nodeTypes={nodeTypes}
                proOptions={proOptions}
                snapGrid={[gridSize, gridSize]}
                connectionLineType='smoothstep'
                fitView
            >
                <Background color="#2a2d3a" gap={gridSize} size={1} />
                <Controls />
                <MiniMap maskColor="rgba(10,11,15,0.7)" />
            </ReactFlow>
        </div>
    );
};
