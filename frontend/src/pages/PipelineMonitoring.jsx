import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineCheckCircle, HiOutlineXCircle, HiOutlineClock, HiOutlineRefresh } from 'react-icons/hi';
import api from '../api/axios';

const statusConfig = {
  SUCCESS: { icon: HiOutlineCheckCircle, color: 'text-emerald-400', bg: 'bg-emerald-400/10', label: 'Success' },
  FAILED: { icon: HiOutlineXCircle, color: 'text-red-400', bg: 'bg-red-400/10', label: 'Failed' },
  RUNNING: { icon: HiOutlineRefresh, color: 'text-blue-400', bg: 'bg-blue-400/10', label: 'Running', animate: true },
  PENDING: { icon: HiOutlineClock, color: 'text-gray-400', bg: 'bg-gray-400/10', label: 'Pending' },
};

const stages = ['CHECKOUT', 'BUILD', 'TEST', 'DOCKER_BUILD', 'DEPLOY'];

const fallbackPipelines = [
  { id: 1, name: 'Build & Deploy v1.2.0', status: 'SUCCESS', type: 'GITHUB_ACTIONS', branch: 'main', commitHash: 'a1b2c3d', commitMessage: 'feat: add dashboard analytics', triggeredBy: 'admin', duration: 180, currentStage: 'COMPLETE' },
  { id: 2, name: 'Build & Deploy v1.1.9', status: 'SUCCESS', type: 'JENKINS', branch: 'main', commitHash: 'e4f5g6h', commitMessage: 'fix: resolve auth token refresh', triggeredBy: 'sarah', duration: 156, currentStage: 'COMPLETE' },
  { id: 3, name: 'Feature Branch Build', status: 'FAILED', type: 'GITHUB_ACTIONS', branch: 'feature/kanban', commitHash: 'i7j8k9l', commitMessage: 'feat: implement drag and drop', triggeredBy: 'mike', duration: 92, currentStage: 'TEST' },
  { id: 4, name: 'PR Validation #42', status: 'RUNNING', type: 'GITHUB_ACTIONS', branch: 'feature/analytics', commitHash: 'q3r4s5t', commitMessage: 'feat: add burndown charts', triggeredBy: 'emily', duration: 0, currentStage: 'TEST' },
  { id: 5, name: 'Security Scan', status: 'SUCCESS', type: 'JENKINS', branch: 'main', commitHash: 'y9z0a1b', commitMessage: 'chore: security patches', triggeredBy: 'admin', duration: 210, currentStage: 'COMPLETE' },
  { id: 6, name: 'Nightly Build', status: 'SUCCESS', type: 'JENKINS', branch: 'develop', commitHash: 'g5h6i7j', commitMessage: 'merge: sprint-2 features', triggeredBy: 'mike', duration: 198, currentStage: 'COMPLETE' },
];

export default function PipelineMonitoring() {
  const [pipelines, setPipelines] = useState([]);

  useEffect(() => {
    api.get('/pipelines').then(res => setPipelines(res.data.data)).catch(() => setPipelines(fallbackPipelines));
  }, []);

  const formatDuration = (s) => s > 0 ? `${Math.floor(s / 60)}m ${s % 60}s` : '—';

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-white">CI/CD Pipelines</h1>
        <p className="text-gray-400 text-sm mt-1">Monitor GitHub Actions & Jenkins builds</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Builds', value: pipelines.length, color: 'from-blue-500 to-indigo-600' },
          { label: 'Successful', value: pipelines.filter(p => p.status === 'SUCCESS').length, color: 'from-emerald-500 to-teal-600' },
          { label: 'Failed', value: pipelines.filter(p => p.status === 'FAILED').length, color: 'from-red-500 to-rose-600' },
          { label: 'Running', value: pipelines.filter(p => p.status === 'RUNNING').length, color: 'from-amber-500 to-orange-600' },
        ].map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="glass-card p-5">
            <p className="text-3xl font-bold text-white">{s.value}</p>
            <p className="text-xs text-gray-400 mt-1">{s.label}</p>
            <div className={`h-1 w-12 mt-3 rounded-full bg-gradient-to-r ${s.color}`} />
          </motion.div>
        ))}
      </div>

      {/* Pipeline Cards */}
      <div className="space-y-4">
        {pipelines.map((pipeline, i) => {
          const config = statusConfig[pipeline.status] || statusConfig.PENDING;
          const Icon = config.icon;
          const stageIndex = stages.indexOf(pipeline.currentStage);

          return (
            <motion.div key={pipeline.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="glass-card-hover p-5">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className={`p-2.5 rounded-xl ${config.bg}`}>
                    <Icon size={22} className={`${config.color} ${config.animate ? 'animate-spin' : ''}`} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">{pipeline.name}</h3>
                    <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                      <span className={`px-2 py-0.5 rounded-full ${pipeline.type === 'GITHUB_ACTIONS' ? 'bg-gray-700 text-gray-300' : 'bg-blue-900/30 text-blue-400'}`}>
                        {pipeline.type === 'GITHUB_ACTIONS' ? '⚡ GitHub Actions' : '🔧 Jenkins'}
                      </span>
                      <span>📌 {pipeline.branch}</span>
                      <span>by {pipeline.triggeredBy}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`${config.color} text-sm font-medium`}>{config.label}</span>
                  <p className="text-xs text-gray-500 mt-1">⏱ {formatDuration(pipeline.duration)}</p>
                </div>
              </div>

              {/* Commit info */}
              <div className="flex items-center gap-2 text-xs text-gray-400 mb-4 bg-dark-700/30 rounded-lg px-3 py-2">
                <code className="text-accent-blue">{pipeline.commitHash?.substring(0, 7)}</code>
                <span>·</span>
                <span className="truncate">{pipeline.commitMessage}</span>
              </div>

              {/* Pipeline stages */}
              <div className="flex items-center gap-1">
                {stages.map((stage, j) => {
                  let stageStatus = 'pending';
                  if (pipeline.status === 'SUCCESS' || pipeline.currentStage === 'COMPLETE') stageStatus = 'passed';
                  else if (j < stageIndex) stageStatus = 'passed';
                  else if (j === stageIndex && pipeline.status === 'RUNNING') stageStatus = 'running';
                  else if (j === stageIndex && pipeline.status === 'FAILED') stageStatus = 'failed';

                  return (
                    <div key={j} className="flex-1 flex items-center gap-1">
                      <div className={`h-2 flex-1 rounded-full transition-all ${
                        stageStatus === 'passed' ? 'bg-emerald-500' :
                        stageStatus === 'running' ? 'bg-blue-500 animate-pulse' :
                        stageStatus === 'failed' ? 'bg-red-500' : 'bg-dark-600'
                      }`} />
                    </div>
                  );
                })}
              </div>
              <div className="flex justify-between mt-1 text-[10px] text-gray-600">
                {stages.map((s, j) => <span key={j}>{s.replace('_', ' ')}</span>)}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
