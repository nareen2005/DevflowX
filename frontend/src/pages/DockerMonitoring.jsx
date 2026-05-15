import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineServer, HiOutlineClock, HiOutlineRefresh } from 'react-icons/hi';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import api from '../api/axios';

const cpuData = [
  { time: '00:00', backend: 20, frontend: 8, db: 12 }, { time: '04:00', backend: 15, frontend: 5, db: 10 },
  { time: '08:00', backend: 35, frontend: 12, db: 18 }, { time: '12:00', backend: 45, frontend: 15, db: 25 },
  { time: '16:00', backend: 38, frontend: 10, db: 20 }, { time: '20:00', backend: 25, frontend: 8, db: 14 },
  { time: '23:59', backend: 18, frontend: 6, db: 11 },
];

const statusColors = {
  RUNNING: { text: 'text-emerald-400', bg: 'bg-emerald-400/10', dot: 'bg-emerald-400' },
  STOPPED: { text: 'text-red-400', bg: 'bg-red-400/10', dot: 'bg-red-400' },
  PAUSED: { text: 'text-amber-400', bg: 'bg-amber-400/10', dot: 'bg-amber-400' },
  ERROR: { text: 'text-red-400', bg: 'bg-red-500/10', dot: 'bg-red-500' },
};

const fallbackContainers = [
  { id: 1, name: 'devflowx-backend', image: 'devflowx/backend:latest', status: 'RUNNING', cpuUsage: 23.5, memoryUsage: 256, memoryLimit: 512, restartCount: 0, ports: '8080:8080' },
  { id: 2, name: 'devflowx-frontend', image: 'devflowx/frontend:latest', status: 'RUNNING', cpuUsage: 8.2, memoryUsage: 128, memoryLimit: 256, restartCount: 0, ports: '3000:80' },
  { id: 3, name: 'postgres-db', image: 'postgres:16-alpine', status: 'RUNNING', cpuUsage: 12.8, memoryUsage: 384, memoryLimit: 1024, restartCount: 1, ports: '5432:5432' },
  { id: 4, name: 'redis-cache', image: 'redis:7-alpine', status: 'RUNNING', cpuUsage: 3.1, memoryUsage: 64, memoryLimit: 128, restartCount: 0, ports: '6379:6379' },
  { id: 5, name: 'nginx-proxy', image: 'nginx:alpine', status: 'RUNNING', cpuUsage: 1.5, memoryUsage: 32, memoryLimit: 64, restartCount: 0, ports: '80:80' },
  { id: 6, name: 'jenkins-server', image: 'jenkins/jenkins:lts', status: 'STOPPED', cpuUsage: 0, memoryUsage: 0, memoryLimit: 2048, restartCount: 3, ports: '8081:8080' },
];

const tooltipStyle = { backgroundColor: '#161630', border: '1px solid #2d2d5e', borderRadius: '12px', color: '#fff' };

export default function DockerMonitoring() {
  const [containers, setContainers] = useState([]);

  useEffect(() => {
    api.get('/containers').then(res => setContainers(res.data.data)).catch(() => setContainers(fallbackContainers));
  }, []);

  const running = containers.filter(c => c.status === 'RUNNING').length;

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-white">Docker Monitoring</h1>
        <p className="text-gray-400 text-sm mt-1">{running} of {containers.length} containers running</p>
      </div>

      {/* System Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Running', value: running, color: 'from-emerald-500 to-teal-600' },
          { label: 'Stopped', value: containers.filter(c => c.status === 'STOPPED').length, color: 'from-red-500 to-rose-600' },
          { label: 'Total Memory', value: `${(containers.reduce((a, c) => a + (c.memoryUsage || 0), 0) / 1024).toFixed(1)} GB`, color: 'from-blue-500 to-indigo-600' },
          { label: 'Avg CPU', value: `${(containers.filter(c => c.status === 'RUNNING').reduce((a, c) => a + (c.cpuUsage || 0), 0) / Math.max(running, 1)).toFixed(1)}%`, color: 'from-purple-500 to-pink-600' },
        ].map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="glass-card p-5">
            <p className="text-3xl font-bold text-white">{s.value}</p>
            <p className="text-xs text-gray-400 mt-1">{s.label}</p>
            <div className={`h-1 w-12 mt-3 rounded-full bg-gradient-to-r ${s.color}`} />
          </motion.div>
        ))}
      </div>

      {/* CPU Chart */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold text-white mb-4">📊 CPU Usage Over Time</h3>
        <ResponsiveContainer width="100%" height={250}>
          <AreaChart data={cpuData}>
            <defs>
              <linearGradient id="cBackend" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="cDb" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e1e3f" />
            <XAxis dataKey="time" stroke="#64748b" fontSize={12} />
            <YAxis stroke="#64748b" fontSize={12} unit="%" />
            <Tooltip contentStyle={tooltipStyle} />
            <Area type="monotone" dataKey="backend" stroke="#6366f1" fill="url(#cBackend)" strokeWidth={2} />
            <Area type="monotone" dataKey="db" stroke="#f59e0b" fill="url(#cDb)" strokeWidth={2} />
            <Area type="monotone" dataKey="frontend" stroke="#10b981" fill="transparent" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Container Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {containers.map((c, i) => {
          const sc = statusColors[c.status] || statusColors.STOPPED;
          const memPct = c.memoryLimit > 0 ? ((c.memoryUsage / c.memoryLimit) * 100).toFixed(0) : 0;
          return (
            <motion.div key={c.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="glass-card-hover p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <HiOutlineServer size={20} className={sc.text} />
                  <div>
                    <h4 className="text-sm font-semibold text-white">{c.name}</h4>
                    <p className="text-xs text-gray-500 font-mono">{c.image}</p>
                  </div>
                </div>
                <span className={`flex items-center gap-1.5 text-xs font-medium px-2 py-1 rounded-full ${sc.bg} ${sc.text}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${sc.dot} ${c.status === 'RUNNING' ? 'animate-pulse' : ''}`} />
                  {c.status}
                </span>
              </div>

              <div className="space-y-3 mt-4">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-400">CPU</span>
                    <span className="text-gray-300">{c.cpuUsage}%</span>
                  </div>
                  <div className="h-1.5 bg-dark-600 rounded-full overflow-hidden">
                    <div className="h-full bg-accent-blue rounded-full transition-all" style={{ width: `${Math.min(c.cpuUsage, 100)}%` }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-400">Memory</span>
                    <span className="text-gray-300">{c.memoryUsage}MB / {c.memoryLimit}MB</span>
                  </div>
                  <div className="h-1.5 bg-dark-600 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full transition-all ${memPct > 80 ? 'bg-red-500' : memPct > 60 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                      style={{ width: `${memPct}%` }} />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between mt-4 text-xs text-gray-500">
                <span>🔌 {c.ports}</span>
                <span className="flex items-center gap-1"><HiOutlineRefresh size={12} /> {c.restartCount} restarts</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
