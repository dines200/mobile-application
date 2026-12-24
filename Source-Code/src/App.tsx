import React, { useCallback, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { SplashScreen } from './components/SplashScreen';
import { TopBar } from './components/TopBar';
import { AppProvider, useApp } from './context/AppContext';
import { GuideDetailPage } from './pages/GuideDetailPage';
import { GuidesPage } from './pages/GuidesPage';
import { HomePage } from './pages/HomePage';
import { OnboardingPage } from './pages/OnboardingPage';
import { PreparednessPage } from './pages/PreparednessPage';
import { QuizPage } from './pages/QuizPage';
import { storage } from './utils/storage';

type LaunchPhase = 'splash' | 'onboarding' | 'app';

const AidquizShell: React.FC = () => {
  const { activeTab, selectedGuideId } = useApp();
  const [phase, setPhase] = useState<LaunchPhase>('splash');

  const handleSplashDone = useCallback(() => {
    setPhase(storage.getOnboarded() ? 'app' : 'onboarding');
  }, []);

  const handleOnboardingFinish = useCallback(() => {
    storage.setOnboarded(true);
    setPhase('app');
  }, []);

  if (phase === 'splash') {
    return (
      <div className="app-shell">
        <SplashScreen onComplete={handleSplashDone} />
      </div>
    );
  }

  if (phase === 'onboarding') {
    return (
      <div className="app-shell">
        <OnboardingPage onFinish={handleOnboardingFinish} />
      </div>
    );
  }

  const renderPage = () => {
    if (activeTab === 'guides' && selectedGuideId) {
      return <GuideDetailPage />;
    }
    switch (activeTab) {
      case 'home':
        return <HomePage />;
      case 'guides':
        return <GuidesPage />;
      case 'quiz':
        return <QuizPage />;
      case 'preparedness':
        return <PreparednessPage />;
    }
  };

  return (
    <div className="app-shell">
      <TopBar />
      <main className="main-content">{renderPage()}</main>
      <BottomNav />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <AidquizShell />
    </AppProvider>
  );
}

export default App;
