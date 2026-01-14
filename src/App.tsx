import React, { useState, useEffect } from 'react';
import { Box, Text } from 'ink';
import Menu from './components/Menu.tsx';
import TypingTest from './components/TypingTest.tsx';
import PracticeMode from './components/PracticeMode.tsx';
import Results from './components/Results.tsx';
import Statistics from './components/Statistics.tsx';
import ErrorAnalysis from './components/ErrorAnalysis.tsx';
import { getRandomText } from './utils/textGenerator.js';
import { loadProfile, saveProfile, updateProfileWithSession } from './utils/storage.js';

/**
 * Main App Component
 * Manages screen routing and application state
 */
export default function App() {
  const [currentScreen, setCurrentScreen] = useState('menu');
  const [currentText, setCurrentText] = useState(getRandomText());
  const [sessionStats, setSessionStats] = useState(null);
  const [testKey, setTestKey] = useState(0);
  const [practiceKey, setPracticeKey] = useState(0);
  const [profile, setProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load profile on mount
  useEffect(() => {
    const initProfile = async () => {
      const loadedProfile = await loadProfile();
      setProfile(loadedProfile);
      setIsLoading(false);
    };
    initProfile();
  }, []);

  // ===== Menu Handlers =====

  // Start a new typing test from menu
  const handleStartTest = () => {
    setCurrentText(getRandomText());
    setSessionStats(null);
    setTestKey(prev => prev + 1);
    setCurrentScreen('typing');
  };

  // Start practice mode from menu
  const handleStartPractice = () => {
    setSessionStats(null);
    setPracticeKey(prev => prev + 1);
    setCurrentScreen('practice');
  };

  // View statistics from menu
  const handleMenuViewStats = () => {
    setCurrentScreen('statistics-menu');
  };

  // ===== Test/Practice Completion =====

  // Handle test completion (both regular and practice mode)
  const handleTestComplete = async (stats) => {
    setSessionStats(stats);

    // Update profile with new session
    if (profile) {
      const updatedProfile = updateProfileWithSession(profile, stats);
      await saveProfile(updatedProfile);
      setProfile(updatedProfile);
    }

    setCurrentScreen('results');
  };

  // ===== Results Screen Handlers =====

  // Retry - start a new test (same mode)
  const handleRetry = () => {
    if (sessionStats?.isPracticeMode) {
      setPracticeKey(prev => prev + 1);
      setCurrentScreen('practice');
    } else {
      setCurrentText(getRandomText());
      setTestKey(prev => prev + 1);
      setCurrentScreen('typing');
    }
    setSessionStats(null);
  };

  // View statistics from results
  const handleViewStats = () => {
    setCurrentScreen('statistics');
  };

  // Analyze errors with AI
  const handleAnalyzeErrors = () => {
    setCurrentScreen('analysis');
  };

  // Back to menu from results
  const handleBackToMenu = () => {
    setSessionStats(null);
    setCurrentScreen('menu');
  };

  // ===== Statistics Screen Handlers =====

  // Back from statistics (context-aware)
  const handleBackFromStats = () => {
    setCurrentScreen('results');
  };

  // Back from statistics accessed via menu
  const handleBackFromStatsMenu = () => {
    setCurrentScreen('menu');
  };

  // ===== Analysis Screen Handlers =====

  // Back from analysis
  const handleBackFromAnalysis = () => {
    setCurrentScreen('results');
  };

  // Save practice texts from AI analysis
  const handleSavePracticeTexts = async (practiceTexts) => {
    if (profile) {
      const updatedProfile = {
        ...profile,
        practiceTexts: [...(profile.practiceTexts || []), ...practiceTexts]
      };
      await saveProfile(updatedProfile);
      setProfile(updatedProfile);
    }
  };

  // ===== Exit Handler =====

  const handleExit = () => {
    process.exit(0);
  };

  // Show loading screen while profile loads
  if (isLoading) {
    return (
      <Box padding={1}>
        <Text color="cyan">Loading profile...</Text>
      </Box>
    );
  }

  // Render the appropriate screen
  const renderScreen = () => {
    switch (currentScreen) {
      case 'menu':
        return (
          <Menu
            profile={profile}
            onStartTest={handleStartTest}
            onPractice={handleStartPractice}
            onViewStats={handleMenuViewStats}
            onExit={handleExit}
          />
        );

      case 'typing':
        return (
          <TypingTest
            key={testKey}
            text={currentText}
            onComplete={handleTestComplete}
            onExit={handleBackToMenu}
          />
        );

      case 'practice':
        return (
          <PracticeMode
            key={practiceKey}
            profile={profile}
            onComplete={handleTestComplete}
            onExit={handleBackToMenu}
          />
        );

      case 'results':
        return (
          <Results
            sessionStats={sessionStats}
            onRetry={handleRetry}
            onViewStats={handleViewStats}
            onAnalyzeErrors={handleAnalyzeErrors}
            onExit={handleBackToMenu}
          />
        );

      case 'statistics':
        return (
          <Statistics
            profile={profile}
            onBack={handleBackFromStats}
          />
        );

      case 'statistics-menu':
        return (
          <Statistics
            profile={profile}
            onBack={handleBackFromStatsMenu}
          />
        );

      case 'analysis':
        return (
          <ErrorAnalysis
            sessionStats={sessionStats}
            onBack={handleBackFromAnalysis}
            onSavePracticeTexts={handleSavePracticeTexts}
          />
        );

      default:
        return (
          <Box padding={1}>
            <Text color="red">Unknown screen: {currentScreen}</Text>
          </Box>
        );
    }
  };

  return (
    <Box flexDirection="column">
      {renderScreen()}
    </Box>
  );
}
