import { useState } from 'react';
import { 
  PlayCircle, 
  CheckCircle, 
  UserCheck, 
  GitBranch, 
  Bell, 
  StopCircle,
  FileText,
  Calendar,
  Users
} from 'lucide-react';
import './Sidebar.css';

const nodeCategories = [
  {
    category: 'Flow Control',
    nodes: [
      {
        type: 'custom',
        label: 'Start Process',
        nodeType: 'start',
        icon: PlayCircle,
        color: '#10b981'
      },
      {
        type: 'custom',
        label: 'End Process',
        nodeType: 'end',
        icon: StopCircle,
        color: '#ef4444'
      },
      {
        type: 'custom',
        label: 'Decision',
        nodeType: 'decision',
        icon: GitBranch,
        color: '#f59e0b'
      }
    ]
  },
  {
    category: 'HR Actions',
    nodes: [
      {
        type: 'custom',
        label: 'Approval',
        nodeType: 'approval',
        icon: UserCheck,
        color: '#3b82f6'
      },
      {
        type: 'custom',
        label: 'Task Assignment',
        nodeType: 'task',
        icon: CheckCircle,
        color: '#8b5cf6'
      },
      {
        type: 'custom',
        label: 'Document Review',
        nodeType: 'document',
        icon: FileText,
        color: '#06b6d4'
      },
      {
        type: 'custom',
        label: 'Schedule Interview',
        nodeType: 'interview',
        icon: Calendar,
        color: '#14b8a6'
      },
      {
        type: 'custom',
        label: 'Team Assignment',
        nodeType: 'team',
        icon: Users,
        color: '#a855f7'
      }
    ]
  },
  {
    category: 'Communication',
    nodes: [
      {
        type: 'custom',
        label: 'Send Notification',
        nodeType: 'notification',
        icon: Bell,
        color: '#ec4899'
      }
    ]
  }
];

const Sidebar = () => {
  const [expandedCategories, setExpandedCategories] = useState(['Flow Control', 'HR Actions', 'Communication']);

  const onDragStart = (event, nodeType, label, type) => {
    event.dataTransfer.setData('application/reactflow', type);
    event.dataTransfer.setData('label', label);
    event.dataTransfer.setData('nodeType', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  const toggleCategory = (category) => {
    setExpandedCategories(prev => 
      prev.includes(category) 
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>Workflow Nodes</h2>
        <p>Drag and drop to canvas</p>
      </div>
      
      <div className="sidebar-content">
        {nodeCategories.map((category) => (
          <div key={category.category} className="node-category">
            <button 
              className="category-header"
              onClick={() => toggleCategory(category.category)}
            >
              <span>{category.category}</span>
              <span className={`arrow ${expandedCategories.includes(category.category) ? 'expanded' : ''}`}>
                ▼
              </span>
            </button>
            
            {expandedCategories.includes(category.category) && (
              <div className="node-list">
                {category.nodes.map((node) => {
                  const Icon = node.icon;
                  return (
                    <div
                      key={node.label}
                      className="node-item"
                      draggable
                      onDragStart={(e) => onDragStart(e, node.nodeType, node.label, node.type)}
                      style={{ '--node-color': node.color }}
                    >
                      <div className="node-icon" style={{ backgroundColor: node.color }}>
                        <Icon size={18} />
                      </div>
                      <span className="node-label">{node.label}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>
      
      <div className="sidebar-footer">
        <div className="help-text">
          <p><strong>Tip:</strong> Connect nodes by dragging from one handle to another</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
