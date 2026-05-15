import { NavLink } from 'react-router-dom';
import { HiOutlineViewGrid, HiOutlineCollection, HiOutlineViewBoards, HiOutlineChartBar, HiOutlineLightningBolt, HiOutlineServer, HiOutlineUserGroup, HiOutlineCog, HiOutlineTrendingUp, HiOutlineX, HiOutlineChevronLeft } from 'react-icons/hi';
import { motion } from 'framer-motion';

const navItems = [
  { path: '/app', icon: HiOutlineViewGrid, label: 'Dashboard', end: true },
  { path: '/app/projects', icon: HiOutlineCollection, label: 'Projects' },
  { path: '/app/kanban', icon: HiOutlineViewBoards, label: 'Kanban Board' },
  { path: '/app/sprints', icon: HiOutlineChartBar, label: 'Sprint Analytics' },
  { path: '/app/pipelines', icon: HiOutlineLightningBolt, label: 'CI/CD Pipelines' },
  { path: '/app/containers', icon: HiOutlineServer, label: 'Docker Monitor' },
  { path: '/app/analytics', icon: HiOutlineTrendingUp, label: 'Analytics' },
  { path: '/app/team', icon: HiOutlineUserGroup, label: 'Team' },
  { path: '/app/profile', icon: HiOutlineCog, label: 'Settings' },
];

export default function Sidebar({ isOpen, onToggle }) {
  return (
    <motion.aside
      initial={false}
      animate={{ width: isOpen ? 256 : 80 }}
      className="fixed top-0 left-0 h-screen z-30 bg-dark-800/80 backdrop-blur-xl border-r border-dark-600/30 flex flex-col"
    >
      {/* Logo */}
      <div className="flex items-center justify-between h-16 px-4 border-b border-dark-600/30">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent-blue to-accent-purple flex items-center justify-center font-bold text-white text-sm">
            DX
          </div>
          {isOpen && (
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-lg font-bold bg-gradient-to-r from-accent-blue to-accent-purple bg-clip-text text-transparent">
              DevFlowX
            </motion.span>
          )}
        </div>
        <button onClick={onToggle} className="text-gray-400 hover:text-white transition-colors p-1">
          {isOpen ? <HiOutlineChevronLeft size={18} /> : null}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.end}
            className={({ isActive }) => `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group ${
              isActive
                ? 'bg-gradient-to-r from-accent-blue/15 to-accent-purple/15 text-white shadow-lg shadow-accent-blue/5'
                : 'text-gray-400 hover:bg-dark-700/50 hover:text-gray-200'
            }`}
          >
            {({ isActive }) => (
              <>
                <div className={`p-1.5 rounded-lg ${isActive ? 'bg-accent-blue/20' : 'group-hover:bg-dark-600/50'}`}>
                  <item.icon size={20} className={isActive ? 'text-accent-blue' : ''} />
                </div>
                {isOpen && (
                  <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm font-medium whitespace-nowrap">
                    {item.label}
                  </motion.span>
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      {isOpen && (
        <div className="p-4 border-t border-dark-600/30">
          <div className="glass-card p-3 text-center">
            <p className="text-xs text-gray-400">DevFlowX v1.0.0</p>
            <p className="text-xs text-gray-500">Enterprise DevOps Platform</p>
          </div>
        </div>
      )}
    </motion.aside>
  );
}
