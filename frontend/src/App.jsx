import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import DashboardLayout from './layouts/DashboardLayout';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import KanbanBoard from './pages/KanbanBoard';
import SprintAnalytics from './pages/SprintAnalytics';
import PipelineMonitoring from './pages/PipelineMonitoring';
import DockerMonitoring from './pages/DockerMonitoring';
import TeamManagement from './pages/TeamManagement';
import ProfileSettings from './pages/ProfileSettings';
import Analytics from './pages/Analytics';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <div className="h-screen flex items-center justify-center bg-dark-900"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-accent-blue"></div></div>;
  return isAuthenticated ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/app" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
            <Route index element={<Dashboard />} />
            <Route path="projects" element={<Projects />} />
            <Route path="kanban" element={<KanbanBoard />} />
            <Route path="kanban/:projectId" element={<KanbanBoard />} />
            <Route path="sprints" element={<SprintAnalytics />} />
            <Route path="pipelines" element={<PipelineMonitoring />} />
            <Route path="containers" element={<DockerMonitoring />} />
            <Route path="team" element={<TeamManagement />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="profile" element={<ProfileSettings />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
