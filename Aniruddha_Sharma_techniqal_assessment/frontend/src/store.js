import { create } from "zustand";
import {
    addEdge,
    applyNodeChanges,
    applyEdgeChanges,
    MarkerType,
} from 'reactflow';

export const useStore = create((set, get) => ({
    nodes: [],
    edges: [],
    nodeIDs: {},
    apiKey: '',
    pipelineResult: null,
    isSubmitting: false,
    submitError: null,

    setApiKey: (key) => set({ apiKey: key }),

    getNodeID: (type) => {
        const newIDs = { ...get().nodeIDs };
        if (newIDs[type] === undefined) newIDs[type] = 0;
        newIDs[type] += 1;
        set({ nodeIDs: newIDs });
        return `${type}-${newIDs[type]}`;
    },

    addNode: (node) => {
        set((state) => ({ nodes: [...state.nodes, node] }));
    },

    onNodesChange: (changes) => {
        set((state) => ({ nodes: applyNodeChanges(changes, state.nodes) }));
    },

    onEdgesChange: (changes) => {
        set((state) => ({ edges: applyEdgeChanges(changes, state.edges) }));
    },

    onConnect: (connection) => {
        set((state) => ({
            edges: addEdge({
                ...connection,
                type: 'smoothstep',
                animated: true,
                style: { stroke: '#6c63ff', strokeWidth: 2 },
                markerEnd: { type: MarkerType.ArrowClosed, height: '16px', width: '16px', color: '#6c63ff' },
            }, state.edges),
        }));
    },

    updateNodeField: (nodeId, fieldName, fieldValue) => {
        set((state) => ({
            nodes: state.nodes.map((node) => {
                if (node.id === nodeId) {
                    return { ...node, data: { ...node.data, [fieldName]: fieldValue } };
                }
                return node;
            }),
        }));
    },

    setPipelineResult: (result) => set({ pipelineResult: result }),
    setIsSubmitting: (v) => set({ isSubmitting: v }),
    setSubmitError: (e) => set({ submitError: e }),
    clearResult: () => set({ pipelineResult: null, submitError: null }),
}));
