import { useState, useCallback } from 'react';
import { applyNodeChanges, applyEdgeChanges, addEdge } from 'reactflow';
import type { Node, Edge, Connection, NodeChange, EdgeChange } from 'reactflow';
import { v4 as uuidv4 } from 'uuid';
import type { WorkflowNodeData, StartNodeData, TaskNodeData, ApprovalNodeData, AutomatedStepNodeData, EndNodeData } from '../types/workflow';

export function useWorkflow() {
  const [nodes, setNodes] = useState<Node<WorkflowNodeData>[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [selectedNode, setSelectedNode] = useState<Node<WorkflowNodeData> | null>(null);

  const onNodesChange = useCallback((changes: NodeChange[]) => {
    setNodes((nds) => applyNodeChanges(changes, nds));
  }, []);

  const onEdgesChange = useCallback((changes: EdgeChange[]) => {
    setEdges((eds) => applyEdgeChanges(changes, eds));
  }, []);

  const onConnect = useCallback((connection: Connection) => {
    setEdges((eds) => addEdge(connection, eds));
  }, []);

  const addNode = useCallback((type: WorkflowNodeData['type'], position?: { x: number; y: number }) => {
    const id = uuidv4();
    const defaultPosition = position || { x: Math.random() * 400, y: Math.random() * 400 };

    let defaultData: WorkflowNodeData;

    switch (type) {
      case 'start':
        defaultData = {
          type: 'start',
          title: 'Start',
          metadata: {},
        } as StartNodeData;
        break;
      case 'task':
        defaultData = {
          type: 'task',
          title: 'New Task',
          assignee: '',
          description: '',
          customFields: {},
        } as TaskNodeData;
        break;
      case 'approval':
        defaultData = {
          type: 'approval',
          title: 'Approval Required',
          approverRole: 'Manager',
          autoApproveThreshold: 0,
        } as ApprovalNodeData;
        break;
      case 'automated':
        defaultData = {
          type: 'automated',
          title: 'Automated Step',
          actionId: '',
          actionParams: {},
        } as AutomatedStepNodeData;
        break;
      case 'end':
        defaultData = {
          type: 'end',
          title: 'End',
          endMessage: '',
          summaryFlag: false,
        } as EndNodeData;
        break;
      default:
        throw new Error(`Unknown node type: ${type}`);
    }

    const newNode: Node<WorkflowNodeData> = {
      id,
      type,
      position: defaultPosition,
      data: defaultData,
    };

    setNodes((nds) => [...nds, newNode]);
    return newNode;
  }, []);

  const updateNodeData = useCallback((nodeId: string, data: Partial<WorkflowNodeData>) => {
    setNodes((nds) =>
      nds.map((node) =>
        node.id === nodeId
          ? { ...node, data: { ...node.data, ...data } as WorkflowNodeData }
          : node
      )
    );

    // Update selected node if it's the one being updated
    if (selectedNode?.id === nodeId) {
      setSelectedNode((node) =>
        node ? { ...node, data: { ...node.data, ...data } as WorkflowNodeData } : null
      );
    }
  }, [selectedNode]);

  const deleteNode = useCallback((nodeId: string) => {
    setNodes((nds) => nds.filter((node) => node.id !== nodeId));
    setEdges((eds) => eds.filter((edge) => edge.source !== nodeId && edge.target !== nodeId));
    if (selectedNode?.id === nodeId) {
      setSelectedNode(null);
    }
  }, [selectedNode]);

  const deleteEdge = useCallback((edgeId: string) => {
    setEdges((eds) => eds.filter((edge) => edge.id !== edgeId));
  }, []);

  const handleNodeClick = useCallback((_event: React.MouseEvent, node: Node<WorkflowNodeData>) => {
    setSelectedNode(node);
  }, []);

  const handlePaneClick = useCallback(() => {
    setSelectedNode(null);
  }, []);

  const handleNodesDelete = useCallback((nodesToDelete: Node[]) => {
    nodesToDelete.forEach((node) => deleteNode(node.id));
  }, [deleteNode]);

  const handleEdgesDelete = useCallback((edgesToDelete: Edge[]) => {
    edgesToDelete.forEach((edge) => {
      if (edge.id) deleteEdge(edge.id);
    });
  }, [deleteEdge]);

  return {
    nodes,
    edges,
    selectedNode,
    setNodes,
    setEdges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    updateNodeData,
    deleteNode,
    deleteEdge,
    handleNodeClick,
    handlePaneClick,
    handleNodesDelete,
    handleEdgesDelete,
  };
}

