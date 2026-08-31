import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { MobileNav } from './components/MobileNav';
import { Footer } from './components/Footer';
import { AchievementToastContainer } from './components/Toast';
import { ErrorBoundary } from './components/ErrorBoundary';

// Pages
import { Home } from './pages/Home';
import { TestCenter } from './pages/TestCenter';
import { Results } from './pages/Results';
import { History } from './pages/History';
import { Achievements } from './pages/Achievements';
import { DailyChallenge } from './pages/DailyChallenge';
import { Profile } from './pages/Profile';
import { Settings } from './pages/Settings';

// Interactive Tests
import { ReactionTest } from './tests/ReactionTest';
import { MemoryTest } from './tests/MemoryTest';
import { AttentionTest } from './tests/AttentionTest';
import { LogicTest } from './tests/LogicTest';
import { VisualPerceptionTest } from './tests/VisualPerceptionTest';
import { ProblemSolvingTest } from './tests/ProblemSolvingTest';

// Services & Types
import { storageService } from './services/storageService';
import { dailyService } from './services/dailyService';
import { UserProfile, AppSettings, DailyChallengeInfo, TestResult } from './types';

export const App: React.FC = () => {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [profile, setProfile] = useState<UserProfile>(() => storageService.getProfile());
  const [settings, setSettings] = useState<AppSettings>(() => storageService.getSettings());
  const [dailyChallenge, setDailyChallenge] = useState<DailyChallengeInfo>(() => dailyService.getTodayChallenge());

  // Apply dark / light mode to HTML element
  useEffect(() => {
    const root = document.documentElement;
    if (settings.darkMode) {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
  }, [settings.darkMode]);

  const handleNavigate = (tab: string, testCategory?: string) => {
    if (tab === 'test_game' && testCategory) {
      setActiveCategory(testCategory);
      setCurrentTab('test_game');
    } else {
      setActiveCategory(null);
      setCurrentTab(tab);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartTestFromCenter = (category: string) => {
    setActiveCategory(category);
    setCurrentTab('test_game');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartDailyChallenge = (category: string) => {
    setActiveCategory(category);
    setCurrentTab('test_game');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTestComplete = (result: TestResult) => {
    // Refresh profile and daily challenge state
    setProfile(storageService.getProfile());
    if (dailyChallenge.category === result.category && !dailyChallenge.completed) {
      const updatedDaily = dailyService.completeChallenge(result.score);
      setDailyChallenge(updatedDaily);
    }
  };

  const handleToggleTheme = () => {
    const updated = storageService.saveSettings({ darkMode: !settings.darkMode });
    setSettings(updated);
  };

  const handleToggleSound = () => {
    const updated = storageService.saveSettings({ soundEnabled: !settings.soundEnabled });
    setSettings(updated);
  };

  const renderActiveTest = () => {
    switch (activeCategory) {
      case 'reaksiya':
        return <ReactionTest onBack={() => setCurrentTab('tests')} onComplete={handleTestComplete} />;
      case 'xotira':
        return <MemoryTest onBack={() => setCurrentTab('tests')} onComplete={handleTestComplete} />;
      case 'diqqat':
        return <AttentionTest onBack={() => setCurrentTab('tests')} onComplete={handleTestComplete} />;
      case 'mantiq':
        return <LogicTest onBack={() => setCurrentTab('tests')} onComplete={handleTestComplete} />;
      case 'vizual':
        return <VisualPerceptionTest onBack={() => setCurrentTab('tests')} onComplete={handleTestComplete} />;
      case 'muammo':
        return <ProblemSolvingTest onBack={() => setCurrentTab('tests')} onComplete={handleTestComplete} />;
      default:
        return <TestCenter onStartTest={handleStartTestFromCenter} />;
    }
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 bg-neuro-grid relative selection:bg-purple-500 selection:text-white transition-colors duration-300">
        
        {/* Top Navbar */}
        <Navbar
          currentTab={currentTab}
          onNavigate={handleNavigate}
          profile={profile}
          settings={settings}
          onToggleTheme={handleToggleTheme}
          onToggleSound={handleToggleSound}
        />

        {/* Real-time Achievement Toast Notifications */}
        <AchievementToastContainer />

        {/* Main Content View */}
        <main className="flex-1">
          {currentTab === 'home' && (
            <Home onNavigate={handleNavigate} dailyChallenge={dailyChallenge} />
          )}

          {currentTab === 'tests' && (
            <TestCenter onStartTest={handleStartTestFromCenter} />
          )}

          {currentTab === 'test_game' && (
            renderActiveTest()
          )}

          {currentTab === 'results' && (
            <Results onNavigate={handleNavigate} />
          )}

          {currentTab === 'history' && (
            <History />
          )}

          {currentTab === 'achievements' && (
            <Achievements />
          )}

          {currentTab === 'daily' && (
            <DailyChallenge onStartChallenge={handleStartDailyChallenge} />
          )}

          {currentTab === 'profile' && (
            <Profile onProfileUpdated={setProfile} />
          )}

          {currentTab === 'settings' && (
            <Settings
              settings={settings}
              onSettingsChanged={setSettings}
            />
          )}
        </main>

        {/* Footer */}
        <Footer onNavigate={handleNavigate} />

        {/* Mobile Bottom Dock Nav */}
        <MobileNav currentTab={currentTab} onNavigate={handleNavigate} />

      </div>
    </ErrorBoundary>
  );
};
