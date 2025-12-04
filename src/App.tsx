import { useState } from 'react';
import { SplashScreen } from './components/splash-screen';
import { DashboardLayout } from './components/dashboard-layout';
import { MainDashboard } from './components/main-dashboard';
import { PredictionsPage } from './components/predictions-page';
import { ResultsPage } from './components/results-page';
import { ColdChainPage } from './components/cold-chain-page';
import { PackagingPage } from './components/packaging-page';
import { ReportsPage } from './components/reports-page';
import { SettingsPage } from './components/settings-page';
import { Toaster } from './components/ui/sonner';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [predictionResults, setPredictionResults] = useState<any>(null);

  if (showSplash) {
    return <SplashScreen onEnter={() => setShowSplash(false)} />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <MainDashboard />;
      case 'predictions':
        return <PredictionsPage onNavigate={setCurrentPage} onPredictionComplete={setPredictionResults} />;
      case 'results':
        return <ResultsPage predictionData={predictionResults} />;
      case 'cold-chain':
        return <ColdChainPage />;
      case 'packaging':
        return <PackagingPage />;
      case 'reports':
        return <ReportsPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <MainDashboard />;
    }
  };

  return (
    <>
      <DashboardLayout currentPage={currentPage} onNavigate={setCurrentPage}>
        {renderPage()}
      </DashboardLayout>
      <Toaster />
    </>
  );
}