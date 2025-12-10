import { useState, useCallback } from 'react';
import ReactFlow, {
  addEdge,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
} from 'reactflow';
import 'reactflow/dist/style.css';
import './App.css';
import Sidebar from './components/Sidebar';
import CustomNode from './components/CustomNode';

const nodeTypes = {
  custom: CustomNode,
};

const initialNodes = [
  {
    id: '1',
    type: 'custom',
    data: { 
      label: 'Start Process',
      nodeType: 'start',
      description: 'Beginning of HR workflow'
    },
    position: { x: 250, y: 50 },
  },
];

const initialEdges = [];

function App() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge({ ...params, animated: true }, eds)),
    [setEdges]
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow');
      const label = event.dataTransfer.getData('label');
      const nodeType = event.dataTransfer.getData('nodeType');

      if (typeof type === 'undefined' || !type) {
        return;
      }

      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode = {
        id: `${Date.now()}`,
        type,
        position,
        data: { 
          label,
          nodeType,
          description: `${label} node`
        },
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [reactFlowInstance, setNodes]
  );

  const onNodesDelete = useCallback(
    (deleted) => {
      console.log('Nodes deleted:', deleted);
    },
    []
  );

  return (
    <div className="app">
      <Sidebar />
      <div className="workflow-container">
        <div className="toolbar">
          <h1>HR Workflow Designer</h1>
          <div className="toolbar-actions">
            <button className="btn btn-secondary">Save Workflow</button>
            <button className="btn btn-primary">Export</button>
          </div>
        </div>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onInit={setReactFlowInstance}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onNodesDelete={onNodesDelete}
          nodeTypes={nodeTypes}
          fitView
          className="workflow-canvas"
        >
          <Background variant="dots" gap={12} size={1} />
          <Controls />
          <MiniMap
            nodeColor={(node) => {
              switch (node.data.nodeType) {
                case 'start':
                  return '#10b981';
                case 'approval':
                  return '#3b82f6';
                case 'task':
                  return '#8b5cf6';
                case 'decision':
                  return '#f59e0b';
                case 'notification':
                  return '#ec4899';
                case 'end':
                  return '#ef4444';
                default:
                  return '#6b7280';
              }
            }}
            maskColor="rgba(0, 0, 0, 0.2)"
          />
        </ReactFlow>
      </div>
    </div>
  );
}

export default App;
