# HR Workflow Designer Module

A React Flow-based workflow designer for creating and testing HR workflows such as onboarding, leave approval, and document verification.

## Features

- **Visual Workflow Canvas**: Drag-and-drop interface for building workflows
- **5 Custom Node Types**:
  - **Start Node**: Workflow entry point with optional metadata
  - **Task Node**: Human tasks with assignee, due date, and custom fields
  - **Approval Node**: Manager/HR approval steps with approver roles and thresholds
  - **Automated Step Node**: System-triggered actions (email, document generation, etc.)
  - **End Node**: Workflow completion with optional summary flag
- **Node Configuration Forms**: Dynamic forms for editing each node type
- **Mock API Integration**: MSW-based mock API for automation actions and workflow simulation
- **Workflow Testing Sandbox**: Test workflows with step-by-step execution logs
- **Validation**: Automatic validation for workflow structure (cycles, disconnected nodes, etc.)

## Tech Stack

- **Framework**: Vite + React
- **Language**: TypeScript
- **Flow Library**: React Flow
- **Mock API**: MSW (Mock Service Worker)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React

## Project Structure

```
src/
├── components/
│   ├── canvas/          # React Flow canvas component
│   ├── nodes/          # Custom node components (5 types)
│   ├── forms/          # Node configuration forms
│   ├── sidebar/        # Node palette sidebar
│   └── sandbox/        # Workflow testing panel
├── hooks/              # Custom React hooks
├── services/           # API services and serialization
├── types/              # TypeScript type definitions
├── mocks/              # MSW mock handlers
└── utils/              # Utility functions (validation, graph utils)
```

## Getting Started

### Prerequisites

- Node.js 18+ (recommended: Node 20+)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

## Usage

### Creating a Workflow

1. **Add Nodes**: Click on node types in the left sidebar to add them to the canvas
2. **Connect Nodes**: Click and drag from a node's bottom handle to another node's top handle
3. **Edit Nodes**: Click on a node to open the configuration form in the right sidebar
4. **Delete Nodes/Edges**: Select and press Delete key, or use the delete controls

### Node Configuration

Each node type has specific configuration options:

- **Start Node**: Title and key-value metadata pairs
- **Task Node**: Title, description, assignee (required), due date, custom fields
- **Approval Node**: Title, approver role (dropdown), auto-approve threshold
- **Automated Step Node**: Title, action selection (from API), dynamic action parameters
- **End Node**: End message and summary flag toggle

### Testing Workflows

1. Click "Show Sandbox" in the header
2. Click "Test Workflow" to simulate execution
3. View step-by-step execution log with status indicators
4. Validation errors are displayed if the workflow structure is invalid

## Architecture Decisions

### State Management
- Uses React hooks (`useState`, `useCallback`) with custom hooks
- No global state management library (Redux/Zustand) needed for prototype
- Workflow state managed in `useWorkflow` hook

### Form Handling
- Controlled components with local state per node
- Real-time validation using `validateNodeData` utility
- Form state synced with node data on update

### Validation
- Client-side validation before simulation
- Graph structure validation (cycles, disconnected nodes, start node check)
- Node data validation per node type

### Mock API
- MSW (Mock Service Worker) for browser-based API mocking
- No separate server required
- Handlers for `/api/automations` and `/api/simulate`

### Graph Traversal
- BFS (Breadth-First Search) for workflow execution simulation
- Simple step-by-step execution log
- Error handling for invalid workflows

## API Endpoints

### GET /api/automations
Returns list of available automation actions:
```json
[
  {
    "id": "send_email",
    "label": "Send Email",
    "params": ["to", "subject", "body"]
  }
]
```

### POST /api/simulate
Accepts workflow JSON and returns simulation result:
```json
{
  "success": true,
  "steps": [
    {
      "step": 1,
      "nodeId": "node-1",
      "nodeTitle": "Start",
      "nodeType": "start",
      "status": "completed",
      "message": "Executed start node: Start",
      "timestamp": "2024-01-01T00:00:00.000Z"
    }
  ],
  "errors": []
}
```

## Design Choices

- **Three-panel layout**: Left sidebar (palette), center canvas, right sidebar (form/sandbox)
- **Color-coded nodes**: Each node type has distinct colors for visual identification
- **Rich node content**: Nodes display key information (title, assignee, role, etc.)
- **Modern UI**: Rounded corners, shadows, clean typography using Tailwind CSS
- **Responsive design**: Works on different screen sizes

## Future Enhancements (Optional)

- Export/Import workflow as JSON
- Node templates
- Undo/Redo functionality
- Visual validation error indicators on nodes
- Auto-layout algorithms
- Node version history

## License

This is a prototype project for demonstration purposes.
