import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { HiOutlinePlus, HiOutlineDotsVertical, HiOutlineUsers, HiOutlineClipboardCheck } from 'react-icons/hi';
import api from '../api/axios';

const priorityColors = { LOW: 'badge-info', MEDIUM: 'badge-warning', HIGH: 'badge-danger', CRITICAL: 'badge-purple' };

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: '', description: '', projectKey: '', priority: 'MEDIUM' });

  useEffect(() => {
    api.get('/projects').then(res => setProjects(res.data.data)).catch(() => {
      setProjects([
        { id: 1, name: 'DevFlowX Platform', description: 'Main platform development', projectKey: 'DFX', priority: 'HIGH', status: 'ACTIVE', totalTasks: 20, completedTasks: 5, memberCount: 5, activeSprints: 1, ownerName: 'Alex Johnson' },
        { id: 2, name: 'Mobile App', description: 'Cross-platform mobile application', projectKey: 'MOB', priority: 'MEDIUM', status: 'ACTIVE', totalTasks: 12, completedTasks: 3, memberCount: 3, activeSprints: 1, ownerName: 'Sarah Williams' },
        { id: 3, name: 'API Gateway', description: 'Microservices API Gateway', projectKey: 'AGW', priority: 'CRITICAL', status: 'ACTIVE', totalTasks: 8, completedTasks: 2, memberCount: 3, activeSprints: 0, ownerName: 'Mike Chen' },
      ]);
    });
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/projects', form);
      setProjects([...projects, res.data.data]);
      setShowModal(false);
      setForm({ name: '', description: '', projectKey: '', priority: 'MEDIUM' });
    } catch {}
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Projects</h1>
          <p className="text-gray-400 text-sm mt-1">{projects.length} active projects</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary flex items-center gap-2">
          <HiOutlinePlus size={18} /> New Project
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, i) => {
          const progress = project.totalTasks > 0 ? Math.round((project.completedTasks / project.totalTasks) * 100) : 0;
          return (
            <motion.div key={project.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="glass-card-hover p-6 cursor-pointer group">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-accent-blue to-accent-purple flex items-center justify-center text-sm font-bold text-white">
                    {project.projectKey}
                  </div>
                  <div>
                    <h3 className="font-semibold text-white group-hover:text-accent-blue transition-colors">{project.name}</h3>
                    <p className="text-xs text-gray-500">{project.ownerName}</p>
                  </div>
                </div>
                <span className={priorityColors[project.priority]}>{project.priority}</span>
              </div>
              <p className="text-sm text-gray-400 mb-4 line-clamp-2">{project.description}</p>
              
              {/* Progress */}
              <div className="mb-4">
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-gray-400">Progress</span>
                  <span className="text-gray-300 font-medium">{progress}%</span>
                </div>
                <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${progress}%` }} transition={{ delay: 0.3, duration: 0.8 }}
                    className="h-full bg-gradient-to-r from-accent-blue to-accent-purple rounded-full" />
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-gray-500">
                <div className="flex items-center gap-1"><HiOutlineClipboardCheck size={14} /> {project.completedTasks}/{project.totalTasks} tasks</div>
                <div className="flex items-center gap-1"><HiOutlineUsers size={14} /> {project.memberCount} members</div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            className="glass-card w-full max-w-lg p-6 mx-4">
            <h2 className="text-xl font-bold text-white mb-6">Create New Project</h2>
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-300 mb-1.5">Project Name</label>
                <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="input-field" placeholder="My Project" required />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-1.5">Project Key</label>
                <input value={form.projectKey} onChange={e => setForm({...form, projectKey: e.target.value.toUpperCase()})} className="input-field" placeholder="PRJ" required maxLength={5} />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-1.5">Description</label>
                <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} className="input-field h-24 resize-none" placeholder="Project description..." />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-1.5">Priority</label>
                <select value={form.priority} onChange={e => setForm({...form, priority: e.target.value})} className="input-field">
                  <option value="LOW">Low</option><option value="MEDIUM">Medium</option>
                  <option value="HIGH">High</option><option value="CRITICAL">Critical</option>
                </select>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary flex-1">Cancel</button>
                <button type="submit" className="btn-primary flex-1">Create Project</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
