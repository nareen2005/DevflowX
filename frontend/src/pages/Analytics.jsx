import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area, RadarChart, PolarGrid, PolarAngleAxis, Radar } from 'recharts';

const monthlyData = [
  { month: 'Jan', tasks: 45, deploys: 12, bugs: 5 }, { month: 'Feb', tasks: 52, deploys: 18, bugs: 3 },
  { month: 'Mar', tasks: 61, deploys: 15, bugs: 8 }, { month: 'Apr', tasks: 78, deploys: 22, bugs: 4 },
  { month: 'May', tasks: 85, deploys: 28, bugs: 6 }, { month: 'Jun', tasks: 92, deploys: 32, bugs: 2 },
];

const deployData = [
  { name: 'Success', value: 78, color: '#10b981' },
  { name: 'Failed', value: 12, color: '#ef4444' },
  { name: 'Running', value: 5, color: '#6366f1' },
  { name: 'Cancelled', value: 5, color: '#64748b' },
];

const productivityData = [
  { subject: 'Code Quality', A: 85 }, { subject: 'Velocity', A: 72 },
  { subject: 'Bug Rate', A: 90 }, { subject: 'Deploy Freq', A: 78 },
  { subject: 'Test Coverage', A: 68 }, { subject: 'Uptime', A: 99 },
];

const heatmapData = Array.from({ length: 7 }, (_, day) =>
  Array.from({ length: 24 }, (_, hour) => ({
    day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][day],
    hour, value: Math.floor(Math.random() * 10),
  }))
).flat();

const tooltipStyle = { backgroundColor: '#161630', border: '1px solid #2d2d5e', borderRadius: '12px', color: '#fff' };

export default function Analytics() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-white">Analytics</h1>
        <p className="text-gray-400 text-sm mt-1">Comprehensive platform insights and metrics</p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {[
          { label: 'Total Commits', value: '1,247', change: '+12%' },
          { label: 'PR Merged', value: '342', change: '+8%' },
          { label: 'Deployments', value: '156', change: '+15%' },
          { label: 'Bugs Fixed', value: '89', change: '-23%' },
          { label: 'Uptime', value: '99.9%', change: 'Stable' },
          { label: 'Team Score', value: '94', change: '+5%' },
        ].map((stat, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="glass-card p-4">
            <p className="text-2xl font-bold text-white">{stat.value}</p>
            <p className="text-xs text-gray-400 mt-1">{stat.label}</p>
            <p className={`text-xs mt-2 ${stat.change.startsWith('+') ? 'text-emerald-400' : stat.change.startsWith('-') ? 'text-red-400' : 'text-gray-400'}`}>{stat.change}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Monthly Activity */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4">📈 Monthly Activity</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e1e3f" />
              <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="tasks" fill="#6366f1" radius={[6, 6, 0, 0]} />
              <Bar dataKey="deploys" fill="#10b981" radius={[6, 6, 0, 0]} />
              <Bar dataKey="bugs" fill="#ef4444" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Deployment Distribution */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4">🎯 Deployment Status</h3>
          <div className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={deployData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={4} dataKey="value">
                  {deployData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {deployData.map((d, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: d.color }} />
                <span className="text-xs text-gray-400">{d.name}: {d.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team Radar & Heatmap */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4">🏆 Performance Radar</h3>
          <ResponsiveContainer width="100%" height={280}>
            <RadarChart data={productivityData}>
              <PolarGrid stroke="#2d2d5e" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 11 }} />
              <Radar name="Team" dataKey="A" stroke="#6366f1" fill="#6366f1" fillOpacity={0.2} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Activity Heatmap */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4">🔥 Productivity Heatmap</h3>
          <div className="grid grid-cols-24 gap-[2px]">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
              Array.from({ length: 24 }, (_, h) => {
                const val = heatmapData.find(d => d.day === day && d.hour === h)?.value || 0;
                return (
                  <div key={`${day}-${h}`} className="aspect-square rounded-sm" title={`${day} ${h}:00 - ${val} activities`}
                    style={{ backgroundColor: val === 0 ? '#1e1e3f' : `rgba(99, 102, 241, ${val / 10})` }} />
                );
              })
            ))}
          </div>
          <div className="flex items-center justify-between mt-3 text-xs text-gray-500">
            <span>Less</span>
            <div className="flex gap-1">
              {[0.1, 0.3, 0.5, 0.7, 0.9].map((o, i) => (
                <div key={i} className="w-3 h-3 rounded-sm" style={{ backgroundColor: `rgba(99, 102, 241, ${o})` }} />
              ))}
            </div>
            <span>More</span>
          </div>
        </div>
      </div>
    </div>
  );
}
