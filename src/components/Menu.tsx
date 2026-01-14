import React, { useState } from 'react';
import { Box, Text, useInput } from 'ink';

/**
 * Menu Component
 * Main menu with navigation options
 */

const menuItems = [
  { id: 'new-test', label: 'Start New Test', description: 'Begin a new typing test' },
  { id: 'practice', label: 'Practice Weak Characters', description: 'Focus on your problem areas' },
  { id: 'statistics', label: 'View Statistics', description: 'See your progress over time' },
  { id: 'exit', label: 'Exit', description: 'Quit the application' },
];

export default function Menu({ profile, onStartTest, onPractice, onViewStats, onExit }) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  // Handle keyboard input
  useInput((input, key) => {
    if (key.upArrow) {
      setSelectedIndex(prev => (prev > 0 ? prev - 1 : menuItems.length - 1));
    } else if (key.downArrow) {
      setSelectedIndex(prev => (prev < menuItems.length - 1 ? prev + 1 : 0));
    } else if (key.return) {
      handleSelect(menuItems[selectedIndex].id);
    } else if (key.escape) {
      onExit();
    }
  }, { isActive: true });

  const handleSelect = (id) => {
    switch (id) {
      case 'new-test':
        onStartTest();
        break;
      case 'practice':
        onPractice();
        break;
      case 'statistics':
        onViewStats();
        break;
      case 'exit':
        onExit();
        break;
    }
  };

  // Get problem characters count
  const problemCharsCount = profile?.problemCharacters
    ? Object.keys(profile.problemCharacters).length
    : 0;

  return (
    <Box flexDirection="column" padding={1}>
      {/* Header */}
      <Box marginBottom={1} flexDirection="column">
        <Text bold color="cyan">
          ╔════════════════════════════════════════╗
        </Text>
        <Text bold color="cyan">
          ║      TYPING TRAINER                    ║
        </Text>
        <Text bold color="cyan">
          ║      AI-Powered Practice               ║
        </Text>
        <Text bold color="cyan">
          ╚════════════════════════════════════════╝
        </Text>
      </Box>

      {/* Quick Stats */}
      {profile && profile.totalTests > 0 && (
        <Box
          borderStyle="single"
          borderColor="gray"
          padding={1}
          marginBottom={1}
        >
          <Box marginRight={4}>
            <Text dimColor>Tests: </Text>
            <Text color="white">{profile.totalTests}</Text>
          </Box>
          <Box marginRight={4}>
            <Text dimColor>Avg WPM: </Text>
            <Text color="green">{profile.averageWPM}</Text>
          </Box>
          <Box>
            <Text dimColor>Avg Accuracy: </Text>
            <Text color="cyan">{profile.averageAccuracy}%</Text>
          </Box>
        </Box>
      )}

      {/* Menu Options */}
      <Box
        borderStyle="round"
        borderColor="cyan"
        padding={1}
        marginBottom={1}
        flexDirection="column"
      >
        {menuItems.map((item, index) => {
          const isSelected = index === selectedIndex;
          const isPractice = item.id === 'practice';

          return (
            <Box
              key={item.id}
              marginBottom={index < menuItems.length - 1 ? 1 : 0}
            >
              <Box width={3}>
                <Text color={isSelected ? 'cyan' : 'gray'}>
                  {isSelected ? '▶ ' : '  '}
                </Text>
              </Box>
              <Box flexDirection="column">
                <Text
                  color={isSelected ? 'white' : 'gray'}
                  bold={isSelected}
                >
                  {item.label}
                  {isPractice && problemCharsCount > 0 && (
                    <Text color="yellow"> ({problemCharsCount} weak chars)</Text>
                  )}
                </Text>
                {isSelected && (
                  <Text dimColor italic>
                    {item.description}
                  </Text>
                )}
              </Box>
            </Box>
          );
        })}
      </Box>

      {/* Navigation Help */}
      <Box
        borderStyle="single"
        borderColor="gray"
        padding={1}
        marginBottom={1}
      >
        <Text dimColor>
          <Text color="yellow">↑↓</Text> Navigate
          <Text color="yellow">Enter</Text> Select
          <Text color="yellow">ESC</Text> Exit
        </Text>
      </Box>

      {/* Footer */}
      <Box>
        <Text dimColor>
          Powered by Gemini AI | v1.0.0
        </Text>
      </Box>
    </Box>
  );
}
