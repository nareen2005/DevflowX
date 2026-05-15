import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import api from '../api/axios';

const fallbackMembers = [
  { id: 1, username: 'admin', fullName: 'Alex Johnson', email: 'admin@devflowx.com', role: 'ADMIN', department: 'Engineering', bio: 'Platform Administrator', active: true },
  { id: 2, username: 'sarah', fullName: 'Sarah Williams', email: 'sarah@devflowx.com', role: 'MANAGER', department: 'Product', bio: 'Product Manager', active: true },
  { id: 3, username: 'mike', fullName: 'Mike Chen', email: 'mike@devflowx.com', role: 'DEVELOPER', department: 'Backend', bio: 'Senior Backend Developer', active: true },
  { id: 4, username: 'emily', fullName: 'Emily Davis', email: 'emily@devflowx.com', role: 'DEVELOPER', department: 'Frontend', bio: 'Frontend Developer', active: true },
  { id: 5, username: 'raj', fullName: 'Raj Patel', email: 'raj@devflowx.com', role: 'DEVELOPER', department: 'DevOps', bio: 'DevOps Engineer', active: true },
];

const roleColors = {
  ADMIN: 'bg-red-500/20 text-red-400',
  MANAGER: 'bg-amber-500/20 text-amber-400',
  DEVELOPER: 'bg-blue-500/20 text-blue-400',
};

export default function TeamManagement() {
  const [members, setMembers] = useState([]);

  useEffect(() => {
    api.get('/users').then(res => setMembers(res.data.data)).catch(() => setMembers(fallbackMembers));
  }, []);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Team Management</h1>
          <p className="text-gray-400 text-sm mt-1">{members.length} team members</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Admins', value: members.filter(m => m.role === 'ADMIN').length, color: 'from-red-500 to-rose-600' },
          { label: 'Managers', value: members.filter(m => m.role === 'MANAGER').length, color: 'from-amber-500 to-orange-600' },
          { label: 'Developers', value: members.filter(m => m.role === 'DEVELOPER').length, color: 'from-blue-500 to-indigo-600' },
        ].map((s, i) => (
          <div key={i} className="glass-card p-5">
            <p className="text-3xl font-bold text-white">{s.value}</p>
            <p className="text-xs text-gray-400 mt-1">{s.label}</p>
            <div className={`h-1 w-12 mt-3 rounded-full bg-gradient-to-r ${s.color}`} />
          </div>
        ))}
      </div>

      {/* Member Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {members.map((member, i) => (
          <motion.div key={member.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="glass-card-hover p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent-blue to-accent-purple flex items-center justify-center text-xl font-bold text-white">
                {member.fullName?.charAt(0)}
              </div>
              <div>
                <h3 className="font-semibold text-white">{member.fullName}</h3>
                <p className="text-sm text-gray-400">@{member.username}</p>
              </div>
            </div>
            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">Role</span>
                <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${roleColors[member.role]}`}>{member.role}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">Department</span>
                <span className="text-xs text-gray-300">{member.department || '—'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">Email</span>
                <span className="text-xs text-gray-300 truncate ml-2">{member.email}</span>
              </div>
            </div>
            {member.bio && <p className="text-xs text-gray-500 italic border-t border-dark-600/30 pt-3">"{member.bio}"</p>}
            <div className="flex items-center gap-2 mt-3">
              <span className={`w-2 h-2 rounded-full ${member.active ? 'bg-emerald-400 animate-pulse' : 'bg-gray-500'}`} />
              <span className="text-xs text-gray-400">{member.active ? 'Online' : 'Offline'}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
