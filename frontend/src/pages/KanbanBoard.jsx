import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { HiOutlinePlus, HiOutlineFlag, HiOutlineChatAlt, HiOutlineCalendar } from 'react-icons/hi';
import api from '../api/axios';

const columns = [
  { key: 'BACKLOG', label: 'Backlog', color: 'bg-gray-500' },
  { key: 'TODO', label: 'To Do', color: 'bg-blue-500' },
  { key: 'IN_PROGRESS', label: 'In Progress', color: 'bg-amber-500' },
  { key: 'TESTING', label: 'Testing', color: 'bg-purple-500' },
  { key: 'DONE', label: 'Done', color: 'bg-emerald-500' },
];

const priorityConfig = {
  LOW: { color: 'text-slate-400 bg-slate-400/10', label: 'Low' },
  MEDIUM: { color: 'text-blue-400 bg-blue-400/10', label: 'Medium' },
  HIGH: { color: 'text-amber-400 bg-amber-400/10', label: 'High' },
  CRITICAL: { color: 'text-red-400 bg-red-400/10', label: 'Critical' },
};

const typeIcons = { TASK: '📋', BUG: '🐛', STORY: '📖', EPIC: '⚡' };

const fallbackTasks = [
  { id: 1, title: 'Setup Spring Boot project', status: 'DONE', priority: 'HIGH', type: 'TASK', storyPoints: 3, assigneeName: 'Mike Chen', tags: 'backend,setup', commentCount: 2 },
  { id: 2, title: 'Configure PostgreSQL', status: 'DONE', priority: 'HIGH', type: 'TASK', storyPoints: 2, assigneeName: 'Mike Chen', tags: 'database', commentCount: 1 },
  { id: 3, title: 'Implement JWT Authentication', status: 'DONE', priority: 'CRITICAL', type: 'STORY', storyPoints: 8, assigneeName: 'Mike Chen', tags: 'security,auth', commentCount: 5 },
  { id: 4, title: 'Implement login/signup API', status: 'IN_PROGRESS', priority: 'HIGH', type: 'STORY', storyPoints: 5, assigneeName: 'Mike Chen', tags: 'api,auth', commentCount: 3 },
  { id: 5, title: 'Build sidebar navigation', status: 'IN_PROGRESS', priority: 'MEDIUM', type: 'TASK', storyPoints: 3, assigneeName: 'Emily Davis', tags: 'frontend,ui', commentCount: 1 },
  { id: 6, title: 'Create React project with Vite', status: 'IN_PROGRESS', priority: 'HIGH', type: 'TASK', storyPoints: 2, assigneeName: 'Emily Davis', tags: 'frontend', commentCount: 0 },
  { id: 7, title: 'Implement dashboard layout', status: 'TODO', priority: 'HIGH', type: 'STORY', storyPoints: 5, assigneeName: 'Emily Davis', tags: 'frontend,dashboard', commentCount: 2 },
  { id: 8, title: 'Create analytics charts', status: 'TODO', priority: 'MEDIUM', type: 'TASK', storyPoints: 5, assigneeName: 'Emily Davis', tags: 'charts', commentCount: 0 },
  { id: 9, title: 'Build Kanban board UI', status: 'TODO', priority: 'HIGH', type: 'STORY', storyPoints: 8, assigneeName: 'Emily Davis', tags: 'kanban,dnd', commentCount: 4 },
  { id: 10, title: 'Fix login redirect bug', status: 'TESTING', priority: 'HIGH', type: 'BUG', storyPoints: 2, assigneeName: 'Mike Chen', tags: 'bug,auth', commentCount: 3 },
  { id: 11, title: 'Optimize API response times', status: 'TESTING', priority: 'MEDIUM', type: 'TASK', storyPoints: 3, assigneeName: 'Mike Chen', tags: 'performance', commentCount: 1 },
  { id: 12, title: 'Create sprint management', status: 'BACKLOG', priority: 'MEDIUM', type: 'STORY', storyPoints: 8, assigneeName: 'Sarah Williams', tags: 'sprint', commentCount: 0 },
  { id: 13, title: 'Build CI/CD pipeline view', status: 'BACKLOG', priority: 'LOW', type: 'STORY', storyPoints: 8, assigneeName: 'Raj Patel', tags: 'cicd', commentCount: 0 },
  { id: 14, title: 'Docker monitoring dashboard', status: 'BACKLOG', priority: 'LOW', type: 'TASK', storyPoints: 5, assigneeName: 'Raj Patel', tags: 'docker', commentCount: 0 },
];

export default function KanbanBoard() {
  const [tasks, setTasks] = useState([]);
  const [draggedTask, setDraggedTask] = useState(null);

  useEffect(() => {
    api.get('/tasks/project/1').then(res => setTasks(res.data.data)).catch(() => setTasks(fallbackTasks));
  }, []);

  const handleDragStart = (e, task) => {
    setDraggedTask(task);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDrop = async (e, status) => {
    e.preventDefault();
    if (!draggedTask) return;
    const updated = tasks.map(t => t.id === draggedTask.id ? { ...t, status } : t);
    setTasks(updated);
    try { await api.patch(`/tasks/${draggedTask.id}/status`, { status }); } catch {}
    setDraggedTask(null);
  };

  const handleDragOver = (e) => e.preventDefault();

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Kanban Board</h1>
          <p className="text-gray-400 text-sm mt-1">DevFlowX Platform · Sprint 2</p>
        </div>
        <button className="btn-primary flex items-center gap-2"><HiOutlinePlus size={18} /> New Task</button>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4">
        {columns.map((col) => {
          const colTasks = tasks.filter(t => t.status === col.key);
          return (
            <div key={col.key}
              onDrop={(e) => handleDrop(e, col.key)}
              onDragOver={handleDragOver}
              className="min-w-[300px] flex-1">
              <div className="flex items-center gap-2 mb-4 px-1">
                <div className={`w-3 h-3 rounded-full ${col.color}`} />
                <h3 className="text-sm font-semibold text-gray-300">{col.label}</h3>
                <span className="text-xs text-gray-500 bg-dark-700 px-2 py-0.5 rounded-full ml-auto">{colTasks.length}</span>
              </div>
              <div className="space-y-3 min-h-[200px] bg-dark-800/30 rounded-2xl p-3">
                {colTasks.map((task, i) => (
                  <motion.div key={task.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}
                    draggable onDragStart={(e) => handleDragStart(e, task)}
                    className="glass-card p-4 cursor-grab active:cursor-grabbing hover:border-accent-blue/30 transition-all group">
                    <div className="flex items-start justify-between mb-2">
                      <span className="text-sm">{typeIcons[task.type] || '📋'}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${priorityConfig[task.priority]?.color}`}>
                        {priorityConfig[task.priority]?.label}
                      </span>
                    </div>
                    <h4 className="text-sm font-medium text-gray-200 mb-2 group-hover:text-white transition-colors">{task.title}</h4>
                    {task.tags && (
                      <div className="flex flex-wrap gap-1 mb-3">
                        {task.tags.split(',').map((tag, j) => (
                          <span key={j} className="text-xs bg-dark-600/50 text-gray-400 px-2 py-0.5 rounded-md">{tag.trim()}</span>
                        ))}
                      </div>
                    )}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 text-xs text-gray-500">
                        {task.storyPoints && <span className="bg-accent-blue/10 text-accent-blue px-1.5 py-0.5 rounded">{task.storyPoints} SP</span>}
                        {task.commentCount > 0 && <span className="flex items-center gap-1"><HiOutlineChatAlt size={12} />{task.commentCount}</span>}
                      </div>
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-accent-blue to-accent-purple flex items-center justify-center text-[9px] font-bold text-white" title={task.assigneeName}>
                        {task.assigneeName?.charAt(0)}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
