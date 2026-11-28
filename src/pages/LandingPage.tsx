import { Navigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { WorkspacePreview } from '@/components/dashboard/WorkspacePreview';

const LandingPage = () => {
  if (localStorage.getItem('token')) return <Navigate to="/dashboard" replace />;
  return <AppShell preview><WorkspacePreview /></AppShell>;
};

export default LandingPage;
