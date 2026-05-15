import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineCollection, HiOutlineClipboardCheck, HiOutlineLightningBolt, HiOutlineServer, HiOutlineUsers, HiOutlineTrendingUp } from 'react-icons/hi';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import api from '../api/axios';

const areaData = [
  { name: 'Mon', tasks: 12, deploys: 3 }, { name: 'Tue', tasks: 19, deploys: 5 },
  { name: 'Wed', tasks: 15, deploys: 2 }, { name: 'Thu', tasks: 25, deploys: 7 },
  { name: 'Fri', tasks: 22, deploys: 4 }, { name: 'Sat', tasks: 8, deploys: 1 },
  { name: 'Sun', tasks: 5, deploys: 1 },
];

const pieData = [
  { name: 'Done', value: 45, color: '#10b981' },
  { name: 'In Progress', value: 25, color: '#6366f1' },
  { name: 'Review', value: 15, color: '#f59e0b' },
  { name: 'Backlog', value: 15, color: '#64748b' },
];

const activities = [
  { user: 'Mike Chen', action: 'completed', item: 'JWT Authentication', time: '2m ago', color: 'bg-emerald-400' },
  { user: 'Emily Davis', action: 'started', item: 'Kanban Board UI', time: '15m ago', color: 'bg-blue-400' },
  { user: 'Raj Patel', action: 'deployed', item: 'v1.2.0 to production', time: '1h ago', color: 'bg-purple-400' },
  { user: 'Sarah Williams', action: 'created', item: 'Sprint 3 - Features', time: '2h ago', color: 'bg-amber-400' },
  { user: 'Alex Johnson', action: 'merged', item: 'PR #42 analytics', time: '3h ago', color: 'bg-cyan-400' },
];

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get('/analytics/dashboard').then(res => setStats(res.data.data)).catch(() =>
      setStats({ totalProjects: 3, activeProjects: 3, totalTasks: 20, completedTasks: 5, pendingTasks: 15, inProgressTasks: 3,
        totalPipelines: 10, successfulPipelines: 7, failedPipelines: 2, runningContainers: 5, totalMembers: 5, deploymentSuccessRate: 70 })
    );
  }, []);

  const statCards = stats ? [
    { label: 'Total Projects', value: stats.totalProjects, icon: HiOutlineCollection, color: 'from-blue-500 to-indigo-600', change: '+2 this month' },
    { label: 'Active Tasks', value: stats.totalTasks, icon: HiOutlineClipboardCheck, color: 'from-emerald-500 to-teal-600', change: `${stats.completedTasks} completed` },
    { label: 'Pipelines', value: stats.totalPipelines, icon: HiOutlineLightningBolt, color: 'from-amber-500 to-orange-600', change: `${stats.deploymentSuccessRate}% success` },
    { label: 'Containers', value: stats.runningContainers, icon: HiOutlineServer, color: 'from-purple-500 to-pink-600', change: 'All healthy' },
    { label: 'Team Members', value: stats.totalMembers, icon: HiOutlineUsers, color: 'from-cyan-500 to-blue-600', change: '3 online' },
    { label: 'Deployment Rate', value: `${stats.deploymentSuccessRate}%`, icon: HiOutlineTrendingUp, color: 'from-rose-500 to-red-600', change: '+5% this week' },
  ] : [];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <p className="text-gray-400 text-sm mt-1">Welcome back! Here's what's happening with your projects.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {statCards.map((card, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="glass-card-hover p-4">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center`}>
                <card.icon size={20} className="text-white" />
              </div>
            </div>
            <p className="text-2xl font-bold text-white">{card.value}</p>
            <p className="text-xs text-gray-400 mt-1">{card.label}</p>
            <p className="text-xs text-emerald-400 mt-2">{card.change}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Area Chart */}
        <div className="lg:col-span-2 glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Weekly Activity</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={areaData}>
              <defs>
                <linearGradient id="colorTasks" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorDeploys" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e1e3f" />
              <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip contentStyle={{ backgroundColor: '#161630', border: '1px solid #2d2d5e', borderRadius: '12px', color: '#fff' }} />
              <Area type="monotone" dataKey="tasks" stroke="#6366f1" fill="url(#colorTasks)" strokeWidth={2} />
              <Area type="monotone" dataKey="deploys" stroke="#10b981" fill="url(#colorDeploys)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Task Distribution</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={85} paddingAngle={4} dataKey="value">
                {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: '#161630', border: '1px solid #2d2d5e', borderRadius: '12px', color: '#fff' }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-4">
            {pieData.map((item, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-xs text-gray-400">{item.name}</span>
                </div>
                <span className="text-xs font-medium text-gray-300">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Activity Feed */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
        <div className="space-y-4">
          {activities.map((a, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
              className="flex items-start gap-4">
              <div className={`w-2 h-2 rounded-full mt-2 ${a.color}`} />
              <div>
                <p className="text-sm text-gray-200">
                  <span className="font-medium text-white">{a.user}</span> {a.action} <span className="text-accent-blue">{a.item}</span>
                </p>
                <p className="text-xs text-gray-500 mt-0.5">{a.time}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
