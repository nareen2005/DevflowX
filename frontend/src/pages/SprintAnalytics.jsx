import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area } from 'recharts';

const burndownData = [
  { day: 'Day 1', ideal: 40, actual: 40 }, { day: 'Day 2', ideal: 36, actual: 38 },
  { day: 'Day 3', ideal: 32, actual: 35 }, { day: 'Day 4', ideal: 28, actual: 30 },
  { day: 'Day 5', ideal: 24, actual: 28 }, { day: 'Day 6', ideal: 20, actual: 24 },
  { day: 'Day 7', ideal: 16, actual: 20 }, { day: 'Day 8', ideal: 12, actual: 16 },
  { day: 'Day 9', ideal: 8, actual: 12 }, { day: 'Day 10', ideal: 4, actual: 8 },
];

const velocityData = [
  { sprint: 'Sprint 1', planned: 24, completed: 20 },
  { sprint: 'Sprint 2', planned: 30, completed: 26 },
  { sprint: 'Sprint 3', planned: 28, completed: 28 },
  { sprint: 'Sprint 4', planned: 35, completed: 30 },
  { sprint: 'Sprint 5', planned: 32, completed: 29 },
];

const teamData = [
  { name: 'Mike Chen', completed: 12, inProgress: 3, role: 'Backend Dev' },
  { name: 'Emily Davis', completed: 8, inProgress: 5, role: 'Frontend Dev' },
  { name: 'Raj Patel', completed: 6, inProgress: 2, role: 'DevOps Eng.' },
  { name: 'Sarah Williams', completed: 10, inProgress: 4, role: 'Product Mgr' },
];

const tooltipStyle = { backgroundColor: '#161630', border: '1px solid #2d2d5e', borderRadius: '12px', color: '#fff' };

export default function SprintAnalytics() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-white">Sprint Analytics</h1>
        <p className="text-gray-400 text-sm mt-1">Sprint 2 — Auth & Dashboard · Active</p>
      </div>

      {/* Sprint Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Tasks', value: '20', color: 'from-blue-500 to-indigo-600' },
          { label: 'Completed', value: '5', color: 'from-emerald-500 to-teal-600' },
          { label: 'In Progress', value: '3', color: 'from-amber-500 to-orange-600' },
          { label: 'Success Rate', value: '83%', color: 'from-purple-500 to-pink-600' },
        ].map((item, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="glass-card p-5">
            <p className="text-3xl font-bold text-white">{item.value}</p>
            <p className="text-xs text-gray-400 mt-1">{item.label}</p>
            <div className={`h-1 w-12 mt-3 rounded-full bg-gradient-to-r ${item.color}`} />
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4">🔥 Burndown Chart</h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={burndownData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e1e3f" />
              <XAxis dataKey="day" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip contentStyle={tooltipStyle} />
              <Line type="monotone" dataKey="ideal" stroke="#64748b" strokeDasharray="5 5" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="actual" stroke="#6366f1" strokeWidth={2.5} dot={{ fill: '#6366f1', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4">🚀 Sprint Velocity</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={velocityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e1e3f" />
              <XAxis dataKey="sprint" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="planned" fill="#4a4a7a" radius={[6, 6, 0, 0]} />
              <Bar dataKey="completed" fill="#6366f1" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Team Performance */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold text-white mb-4">👥 Team Performance</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {teamData.map((member, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="bg-dark-700/30 border border-dark-600/20 rounded-xl p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-blue to-accent-purple flex items-center justify-center text-sm font-bold text-white">
                  {member.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{member.name}</p>
                  <p className="text-xs text-gray-500">{member.role}</p>
                </div>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-emerald-400">{member.completed} done</span>
                <span className="text-amber-400">{member.inProgress} active</span>
              </div>
              <div className="h-2 bg-dark-600 rounded-full mt-2 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"
                  style={{ width: `${(member.completed / (member.completed + member.inProgress)) * 100}%` }} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
