import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { HiOutlineBell, HiOutlineSearch, HiOutlineMenu, HiOutlineLogout, HiOutlineUser } from 'react-icons/hi';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ onMenuToggle }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const notifications = [
    { id: 1, title: 'Build Successful', message: 'v1.2.0 deployed to production', time: '2m ago', type: 'success' },
    { id: 2, title: 'Sprint 2 Started', message: 'Auth & Dashboard sprint is active', time: '1h ago', type: 'info' },
    { id: 3, title: 'Task Assigned', message: 'Build Kanban Board UI assigned to you', time: '3h ago', type: 'task' },
    { id: 4, title: 'Build Failed', message: 'feature/kanban branch failed', time: '5h ago', type: 'error' },
  ];

  return (
    <header className="h-16 bg-dark-800/60 backdrop-blur-xl border-b border-dark-600/30 flex items-center justify-between px-6 sticky top-0 z-20">
      <div className="flex items-center gap-4">
        <button onClick={onMenuToggle} className="text-gray-400 hover:text-white transition-colors lg:hidden">
          <HiOutlineMenu size={22} />
        </button>
        <div className="relative hidden md:block">
          <HiOutlineSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={18} />
          <input
            type="text"
            placeholder="Search projects, tasks, pipelines..."
            className="bg-dark-700/50 border border-dark-600/30 rounded-xl pl-10 pr-4 py-2 text-sm text-gray-300 placeholder-gray-500 w-80 outline-none focus:border-accent-blue/50 transition-colors"
          />
          <kbd className="absolute right-3 top-1/2 transform -translate-y-1/2 text-xs text-gray-600 bg-dark-600 px-1.5 py-0.5 rounded">⌘K</kbd>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Notifications */}
        <div className="relative">
          <button onClick={() => { setShowNotifications(!showNotifications); setShowProfile(false); }} className="relative p-2 text-gray-400 hover:text-white hover:bg-dark-700/50 rounded-xl transition-all">
            <HiOutlineBell size={20} />
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-accent-red rounded-full text-[10px] flex items-center justify-center font-bold text-white">4</span>
          </button>
          <AnimatePresence>
            {showNotifications && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
                className="absolute right-0 mt-2 w-80 glass-card border border-dark-500/30 shadow-2xl shadow-black/50 overflow-hidden">
                <div className="p-4 border-b border-dark-600/30 flex justify-between items-center">
                  <h3 className="font-semibold text-white">Notifications</h3>
                  <button className="text-xs text-accent-blue hover:text-accent-purple">Mark all read</button>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.map(n => (
                    <div key={n.id} className="px-4 py-3 hover:bg-dark-700/30 transition-colors cursor-pointer border-b border-dark-700/20">
                      <div className="flex items-start gap-3">
                        <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${n.type === 'success' ? 'bg-emerald-400' : n.type === 'error' ? 'bg-red-400' : n.type === 'task' ? 'bg-blue-400' : 'bg-amber-400'}`} />
                        <div>
                          <p className="text-sm font-medium text-gray-200">{n.title}</p>
                          <p className="text-xs text-gray-400 mt-0.5">{n.message}</p>
                          <p className="text-xs text-gray-600 mt-1">{n.time}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Profile */}
        <div className="relative">
          <button onClick={() => { setShowProfile(!showProfile); setShowNotifications(false); }} className="flex items-center gap-3 hover:bg-dark-700/50 rounded-xl px-3 py-2 transition-all">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-accent-blue to-accent-purple flex items-center justify-center text-sm font-bold text-white">
              {user?.fullName?.charAt(0) || 'U'}
            </div>
            <div className="hidden md:block text-left">
              <p className="text-sm font-medium text-gray-200">{user?.fullName || 'User'}</p>
              <p className="text-xs text-gray-500">{user?.role || 'Developer'}</p>
            </div>
          </button>
          <AnimatePresence>
            {showProfile && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
                className="absolute right-0 mt-2 w-56 glass-card border border-dark-500/30 shadow-2xl shadow-black/50 overflow-hidden">
                <div className="p-4 border-b border-dark-600/30">
                  <p className="font-semibold text-white">{user?.fullName}</p>
                  <p className="text-xs text-gray-400">{user?.email}</p>
                </div>
                <div className="p-2">
                  <button onClick={() => { navigate('/app/profile'); setShowProfile(false); }} className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-300 hover:bg-dark-700/50 rounded-lg transition-colors">
                    <HiOutlineUser size={16} /> Profile Settings
                  </button>
                  <button onClick={() => { logout(); navigate('/login'); }} className="w-full flex items-center gap-3 px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 rounded-lg transition-colors">
                    <HiOutlineLogout size={16} /> Logout
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
