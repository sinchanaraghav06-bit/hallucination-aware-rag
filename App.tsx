
import React from 'react';
import AuthPage from './components/AuthPage';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import QueryLab from './components/QueryLab';
import KnowledgeVault from './components/KnowledgeVault';
import HistoryLogs from './components/HistoryLogs';
import { ViewType } from './types';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = React.useState(false);
  const [activeView, setActiveView] = React.useState<ViewType>('dashboard');

  if (!isAuthenticated) {
    return <AuthPage onLogin={() => setIsAuthenticated(true)} />;
  }

  const renderContent = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'query':
        return <QueryLab />;
      case 'vault':
        return <KnowledgeVault />;
      case 'history':
        return <HistoryLogs />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout 
      activeView={activeView} 
      onNavigate={setActiveView} 
      onLogout={() => setIsAuthenticated(false)}
    >
      {renderContent()}
    </Layout>
  );
};

export default App;
