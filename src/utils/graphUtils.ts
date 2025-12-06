import type { Node, Edge } from 'reactflow';
import type { ValidationError } from '../types/workflow';

/**
 * Check if workflow has a start node
 */
export function hasStartNode(nodes: Node[]): boolean {
  return nodes.some((node) => node.data?.type === 'start');
}

/**
 * Check if workflow has cycles using DFS
 */
export function hasCycles(nodes: Node[], edges: Edge[]): boolean {
  const visited = new Set<string>();
  const recStack = new Set<string>();

  // Build adjacency list
  const adjList = new Map<string, string[]>();
  nodes.forEach((node) => adjList.set(node.id, []));
  edges.forEach((edge) => {
    const source = edge.source;
    if (!adjList.has(source)) adjList.set(source, []);
    adjList.get(source)!.push(edge.target);
  });

  function dfs(nodeId: string): boolean {
    if (recStack.has(nodeId)) return true; // Cycle detected
    if (visited.has(nodeId)) return false;

    visited.add(nodeId);
    recStack.add(nodeId);

    const neighbors = adjList.get(nodeId) || [];
    for (const neighbor of neighbors) {
      if (dfs(neighbor)) return true;
    }

    recStack.delete(nodeId);
    return false;
  }

  for (const nodeId of adjList.keys()) {
    if (!visited.has(nodeId) && dfs(nodeId)) {
      return true;
    }
  }

  return false;
}

/**
 * Check if all nodes are connected
 */
export function areNodesConnected(nodes: Node[], edges: Edge[]): boolean {
  if (nodes.length === 0) return true;
  if (nodes.length === 1) return true;

  const adjList = new Map<string, string[]>();
  nodes.forEach((node) => adjList.set(node.id, []));
  edges.forEach((edge) => {
    const source = edge.source;
    const target = edge.target;
    if (!adjList.has(source)) adjList.set(source, []);
    if (!adjList.has(target)) adjList.set(target, []);
    adjList.get(source)!.push(target);
    adjList.get(target)!.push(source); // Undirected for connectivity check
  });

  // BFS to check connectivity
  const visited = new Set<string>();
  const queue: string[] = [nodes[0].id];
  visited.add(nodes[0].id);

  while (queue.length > 0) {
    const current = queue.shift()!;
    const neighbors = adjList.get(current) || [];
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }

  return visited.size === nodes.length;
}

/**
 * Validate workflow structure
 */
export function validateWorkflow(
  nodes: Node[],
  edges: Edge[]
): ValidationError[] {
  const errors: ValidationError[] = [];

  if (!hasStartNode(nodes)) {
    errors.push({
      message: 'Workflow must have at least one Start node',
      type: 'missing_start',
    });
  }

  if (hasCycles(nodes, edges)) {
    errors.push({
      message: 'Workflow contains cycles',
      type: 'cycle',
    });
  }

  if (!areNodesConnected(nodes, edges)) {
    errors.push({
      message: 'Some nodes are disconnected from the workflow',
      type: 'disconnected',
    });
  }

  return errors;
}

/**
 * Find start nodes
 */
export function findStartNodes(nodes: Node[]): Node[] {
  return nodes.filter((node) => node.data?.type === 'start');
}

/**
 * Traverse workflow from start nodes (BFS)
 */
export function traverseWorkflow(
  nodes: Node[],
  edges: Edge[]
): { order: string[]; path: string[][] } {
  const startNodes = findStartNodes(nodes);
  if (startNodes.length === 0) return { order: [], path: [] };

  const adjList = new Map<string, string[]>();
  nodes.forEach((node) => adjList.set(node.id, []));
  edges.forEach((edge) => {
    const source = edge.source;
    if (!adjList.has(source)) adjList.set(source, []);
    adjList.get(source)!.push(edge.target);
  });

  const visited = new Set<string>();
  const order: string[] = [];
  const paths: string[][] = [];

  function bfs(startId: string) {
    const queue: { nodeId: string; path: string[] }[] = [
      { nodeId: startId, path: [startId] },
    ];
    visited.add(startId);
    order.push(startId);

    while (queue.length > 0) {
      const { nodeId, path } = queue.shift()!;
      const neighbors = adjList.get(nodeId) || [];

      if (neighbors.length === 0) {
        paths.push([...path]);
      }

      for (const neighbor of neighbors) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          order.push(neighbor);
          queue.push({ nodeId: neighbor, path: [...path, neighbor] });
        }
      }
    }
  }

  startNodes.forEach((node) => {
    if (!visited.has(node.id)) {
      bfs(node.id);
    }
  });

  return { order, path: paths };
}

