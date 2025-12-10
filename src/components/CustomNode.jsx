import { memo } from 'react';
import { Handle, Position } from 'reactflow';
import { 
  PlayCircle, 
  StopCircle, 
  UserCheck, 
  GitBranch, 
  Bell, 
  CheckCircle,
  FileText,
  Calendar,
  Users
} from 'lucide-react';
import './CustomNode.css';

const iconMap = {
  start: PlayCircle,
  end: StopCircle,
  approval: UserCheck,
  decision: GitBranch,
  notification: Bell,
  task: CheckCircle,
  document: FileText,
  interview: Calendar,
  team: Users,
};

const colorMap = {
  start: '#10b981',
  end: '#ef4444',
  approval: '#3b82f6',
  decision: '#f59e0b',
  notification: '#ec4899',
  task: '#8b5cf6',
  document: '#06b6d4',
  interview: '#14b8a6',
  team: '#a855f7',
};

const CustomNode = ({ data, isConnectable }) => {
  const Icon = iconMap[data.nodeType] || CheckCircle;
  const color = colorMap[data.nodeType] || '#6b7280';

  return (
    <div className="custom-node" style={{ '--node-color': color }}>
      {data.nodeType !== 'start' && (
        <Handle
          type="target"
          position={Position.Top}
          isConnectable={isConnectable}
          className="custom-handle"
        />
      )}
      
      <div className="node-header">
        <div className="node-icon-wrapper" style={{ backgroundColor: color }}>
          <Icon size={20} color="white" />
        </div>
        <div className="node-title">{data.label}</div>
      </div>
      
      {data.description && (
        <div className="node-description">
          {data.description}
        </div>
      )}
      
      {data.nodeType !== 'end' && (
        <Handle
          type="source"
          position={Position.Bottom}
          isConnectable={isConnectable}
          className="custom-handle"
        />
      )}
    </div>
  );
};

export default memo(CustomNode);
