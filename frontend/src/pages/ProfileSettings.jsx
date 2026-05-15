import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

export default function ProfileSettings() {
  const { user } = useAuth();
  const [form, setForm] = useState({
    fullName: user?.fullName || '',
    email: user?.email || '',
    bio: '',
    department: '',
  });
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-white">Profile Settings</h1>
        <p className="text-gray-400 text-sm mt-1">Manage your account settings and preferences</p>
      </div>

      {saved && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
          className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-4 py-3 text-sm text-emerald-400">
          ✓ Profile updated successfully
        </motion.div>
      )}

      {/* Avatar */}
      <div className="glass-card p-6">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-accent-blue to-accent-purple flex items-center justify-center text-3xl font-bold text-white">
            {user?.fullName?.charAt(0) || 'U'}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">{user?.fullName}</h3>
            <p className="text-sm text-gray-400">@{user?.username}</p>
            <span className="inline-block mt-2 text-xs px-2.5 py-0.5 rounded-full bg-accent-blue/20 text-accent-blue font-medium">{user?.role}</span>
          </div>
        </div>
      </div>

      {/* Profile Form */}
      <form onSubmit={handleSave} className="glass-card p-6 space-y-5">
        <h3 className="text-lg font-semibold text-white mb-2">Personal Info</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-300 mb-1.5">Full Name</label>
            <input value={form.fullName} onChange={e => setForm({...form, fullName: e.target.value})} className="input-field" />
          </div>
          <div>
            <label className="block text-sm text-gray-300 mb-1.5">Email</label>
            <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="input-field" />
          </div>
          <div>
            <label className="block text-sm text-gray-300 mb-1.5">Department</label>
            <input value={form.department} onChange={e => setForm({...form, department: e.target.value})} className="input-field" placeholder="Engineering" />
          </div>
          <div>
            <label className="block text-sm text-gray-300 mb-1.5">Role</label>
            <input value={user?.role || ''} disabled className="input-field opacity-50 cursor-not-allowed" />
          </div>
        </div>
        <div>
          <label className="block text-sm text-gray-300 mb-1.5">Bio</label>
          <textarea value={form.bio} onChange={e => setForm({...form, bio: e.target.value})} className="input-field h-24 resize-none" placeholder="Tell us about yourself..." />
        </div>
        <button type="submit" className="btn-primary">Save Changes</button>
      </form>

      {/* Security Section */}
      <div className="glass-card p-6 space-y-4">
        <h3 className="text-lg font-semibold text-white">Security</h3>
        <div className="flex items-center justify-between bg-dark-700/30 rounded-xl p-4">
          <div>
            <p className="text-sm font-medium text-gray-200">Password</p>
            <p className="text-xs text-gray-500">Last changed 30 days ago</p>
          </div>
          <button className="btn-secondary text-sm py-2">Change Password</button>
        </div>
        <div className="flex items-center justify-between bg-dark-700/30 rounded-xl p-4">
          <div>
            <p className="text-sm font-medium text-gray-200">Two-Factor Authentication</p>
            <p className="text-xs text-gray-500">Add an extra layer of security</p>
          </div>
          <button className="btn-secondary text-sm py-2">Enable 2FA</button>
        </div>
      </div>
    </div>
  );
}
