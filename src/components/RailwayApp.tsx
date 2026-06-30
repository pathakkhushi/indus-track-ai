import { useState } from 'react';
import Navigation from './Navigation';
import RailwayDashboard from './RailwayDashboard';
import AIAnalyticsDashboard from './AIAnalyticsDashboard';
import RouteOptimizerPage from './RouteOptimizerPage';
import MaintenanceManagement from './MaintenanceManagement';
import SecurityCenter from './SecurityCenter';
import ReportsAnalytics from './ReportsAnalytics';
import SystemSettings from './SystemSettings';

const RailwayApp = () => {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <RailwayDashboard />;
      case 'ai-analytics':
        return <AIAnalyticsDashboard />;
      case 'route-optimizer':
        return <RouteOptimizerPage />;
      case 'maintenance':
        return <MaintenanceManagement />;
      case 'security':
        return <SecurityCenter />;
      case 'reports':
        return <ReportsAnalytics />;
      case 'settings':
        return <SystemSettings />;
      default:
        return <RailwayDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground p-4 space-y-6">
      <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
      {renderPage()}
    </div>
  );
};

export default RailwayApp;