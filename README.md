# HR Workflow Designer

A modern, interactive HR workflow designer built with React and React Flow. Design and visualize HR processes with an intuitive drag-and-drop interface.

## Features

- 🎨 **Visual Workflow Builder**: Drag and drop nodes to create complex HR workflows
- 🔄 **Multiple Node Types**: Including approval, tasks, decisions, notifications, and more
- 🎯 **Interactive Canvas**: Pan, zoom, and connect nodes with ease
- 💾 **Mini Map**: Navigate large workflows efficiently
- 🌙 **Dark Theme**: Modern, eye-friendly dark interface
- ⚡ **Real-time Updates**: See changes instantly as you build

## Node Types

### Flow Control
- **Start Process**: Begin your workflow
- **End Process**: Complete your workflow
- **Decision**: Create branching logic

### HR Actions
- **Approval**: Add approval steps
- **Task Assignment**: Assign tasks to team members
- **Document Review**: Review and process documents
- **Schedule Interview**: Plan interview sessions
- **Team Assignment**: Assign to teams

### Communication
- **Send Notification**: Send alerts and notifications

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser to `http://localhost:3000`

## Usage

1. **Add Nodes**: Drag node types from the left sidebar onto the canvas
2. **Connect Nodes**: Click and drag from one node's handle to another
3. **Move Nodes**: Click and drag nodes to reposition them
4. **Delete Nodes**: Select a node and press Delete/Backspace
5. **Navigate**: Use mouse wheel to zoom, click and drag canvas to pan

## Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Technologies Used

- **React 18**: Modern UI framework
- **Vite**: Fast build tool and dev server
- **React Flow**: Workflow visualization library
- **Lucide React**: Beautiful icon set

## Project Structure

```
src/
├── components/
│   ├── CustomNode.jsx      # Custom node component
│   ├── CustomNode.css      # Node styling
│   ├── Sidebar.jsx         # Node palette sidebar
│   └── Sidebar.css         # Sidebar styling
├── App.jsx                 # Main application component
├── App.css                 # Application styling
├── main.jsx               # Application entry point
└── index.css              # Global styles
```

## License

MIT License - feel free to use this project for your own purposes.

## Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.
