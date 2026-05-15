import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineLightningBolt, HiOutlineViewBoards, HiOutlineChartBar, HiOutlineServer, HiOutlineCog, HiOutlineShieldCheck } from 'react-icons/hi';

const features = [
  { icon: HiOutlineViewBoards, title: 'Kanban Boards', desc: 'Drag-and-drop task management with real-time updates', color: 'from-blue-500 to-indigo-600' },
  { icon: HiOutlineLightningBolt, title: 'CI/CD Pipelines', desc: 'Monitor GitHub Actions and Jenkins builds in real-time', color: 'from-amber-500 to-orange-600' },
  { icon: HiOutlineChartBar, title: 'Sprint Analytics', desc: 'Burndown charts, velocity tracking, and team metrics', color: 'from-emerald-500 to-teal-600' },
  { icon: HiOutlineServer, title: 'Docker Monitor', desc: 'Container health, CPU, memory, and uptime tracking', color: 'from-purple-500 to-pink-600' },
  { icon: HiOutlineCog, title: 'Agile Workflow', desc: 'Sprint planning, backlog management, and retrospectives', color: 'from-cyan-500 to-blue-600' },
  { icon: HiOutlineShieldCheck, title: 'Secure Access', desc: 'JWT authentication with role-based access control', color: 'from-red-500 to-rose-600' },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-dark-950 overflow-hidden">
      {/* Animated background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-blue/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-purple/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-accent-cyan/5 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
      </div>

      {/* Navbar */}
      <nav className="relative z-10 flex items-center justify-between px-6 lg:px-20 py-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-blue to-accent-purple flex items-center justify-center font-bold text-white">DX</div>
          <span className="text-xl font-bold bg-gradient-to-r from-accent-blue to-accent-purple bg-clip-text text-transparent">DevFlowX</span>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/login" className="text-gray-400 hover:text-white transition-colors font-medium px-4 py-2">Sign In</Link>
          <Link to="/signup" className="btn-primary text-sm">Get Started</Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pt-20 pb-32 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div className="inline-flex items-center gap-2 bg-accent-blue/10 border border-accent-blue/20 rounded-full px-4 py-1.5 mb-8">
            <span className="w-2 h-2 rounded-full bg-accent-blue animate-pulse" />
            <span className="text-sm text-accent-blue font-medium">Enterprise DevOps Platform</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
            <span className="text-white">Ship Faster with</span><br />
            <span className="bg-gradient-to-r from-accent-blue via-accent-purple to-accent-cyan bg-clip-text text-transparent">DevFlowX</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            The all-in-one DevOps project management platform. Manage sprints, track CI/CD pipelines,
            monitor containers, and boost team productivity — all in one beautiful dashboard.
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link to="/signup" className="btn-primary text-lg px-8 py-3.5">Start Free Trial</Link>
            <Link to="/login" className="btn-secondary text-lg px-8 py-3.5">View Demo</Link>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: '10K+', label: 'Active Projects' },
            { value: '99.9%', label: 'Uptime SLA' },
            { value: '50M+', label: 'Tasks Managed' },
            { value: '500+', label: 'Teams Onboarded' },
          ].map((stat, i) => (
            <div key={i} className="glass-card p-6 text-center">
              <p className="text-3xl font-bold bg-gradient-to-r from-accent-blue to-accent-purple bg-clip-text text-transparent">{stat.value}</p>
              <p className="text-sm text-gray-400 mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Features */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-32">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Everything You Need</h2>
        <p className="text-gray-400 text-center mb-16 max-w-xl mx-auto">Powerful tools designed for modern DevOps teams to ship faster and more reliably.</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className="glass-card-hover p-6 group">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <f.icon size={24} className="text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{f.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-dark-700/30 py-8 text-center">
        <p className="text-sm text-gray-500">© 2025 DevFlowX. Built with Spring Boot, React & Docker.</p>
      </footer>
    </div>
  );
}
