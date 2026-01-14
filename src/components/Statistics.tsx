import React from 'react';
import { Box, Text, useInput } from 'ink';
import { getTopProblemCharacters } from '../utils/storage.js';

/**
 * Statistics Component
 * Displays user statistics and progress over time
 */
export default function Statistics({ profile, onBack }) {
  // Handle keyboard input for navigation
  useInput((input, key) => {
    if (key.escape) {
      onBack();
    }
  }, { isActive: true });

  // Format timestamp to readable date
  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Format duration
  const formatDuration = (ms) => {
    const seconds = Math.floor(ms / 1000);
    return `${seconds}s`;
  };

  // Get top problem characters
  const problemChars = getTopProblemCharacters(profile, 10);

  // Calculate improvement trend (last 5 vs previous 5)
  const getImprovementTrend = () => {
    if (profile.history.length < 5) return null;

    const recent5 = profile.history.slice(0, 5);
    const previous5 = profile.history.slice(5, 10);

    if (previous5.length === 0) return null;

    const recentAvgWPM = recent5.reduce((sum, s) => sum + s.wpm, 0) / recent5.length;
    const previousAvgWPM = previous5.reduce((sum, s) => sum + s.wpm, 0) / previous5.length;

    const diff = recentAvgWPM - previousAvgWPM;
    return {
      wpmDiff: Math.round(diff),
      improving: diff > 0
    };
  };

  const trend = getImprovementTrend();

  return (
    <Box flexDirection="column" padding={1}>
      {/* Header */}
      <Box marginBottom={1}>
        <Text bold color="cyan">
          Your Typing Statistics
        </Text>
      </Box>

      {/* Overall Stats Card */}
      <Box
        borderStyle="round"
        borderColor="green"
        padding={1}
        marginBottom={1}
        flexDirection="column"
      >
        <Text bold color="yellow" marginBottom={1}>
          Overall Performance
        </Text>

        <Box marginBottom={1}>
          <Box width={20}>
            <Text color="cyan">Total Tests:</Text>
          </Box>
          <Text bold color="white">
            {profile.totalTests}
          </Text>
        </Box>

        <Box marginBottom={1}>
          <Box width={20}>
            <Text color="cyan">Average WPM:</Text>
          </Box>
          <Text bold color="white">
            {profile.averageWPM}
          </Text>
        </Box>

        <Box>
          <Box width={20}>
            <Text color="cyan">Average Accuracy:</Text>
          </Box>
          <Text bold color="white">
            {profile.averageAccuracy}%
          </Text>
        </Box>
      </Box>

      {/* Improvement Trend */}
      {trend && (
        <Box
          borderStyle="single"
          borderColor={trend.improving ? 'green' : 'yellow'}
          padding={1}
          marginBottom={1}
        >
          <Text color={trend.improving ? 'green' : 'yellow'}>
            {trend.improving ? '📈' : '📉'} Trend: {trend.improving ? '+' : ''}{trend.wpmDiff} WPM (last 5 vs previous 5 tests)
          </Text>
        </Box>
      )}

      {/* Recent History */}
      {profile.history.length > 0 && (
        <Box
          borderStyle="single"
          borderColor="cyan"
          padding={1}
          marginBottom={1}
          flexDirection="column"
        >
          <Text bold color="yellow" marginBottom={1}>
            Recent Sessions (Last {Math.min(10, profile.history.length)})
          </Text>

          {profile.history.slice(0, 10).map((session, i) => (
            <Box key={i} marginBottom={i < 9 ? 1 : 0}>
              <Box width={16}>
                <Text dimColor>{formatDate(session.timestamp)}</Text>
              </Box>
              <Box width={12}>
                <Text color="green">{session.wpm} WPM</Text>
              </Box>
              <Box width={14}>
                <Text color="cyan">{session.accuracy}% acc</Text>
              </Box>
              <Box width={12}>
                <Text color="yellow">{session.errors} errors</Text>
              </Box>
              <Box>
                <Text dimColor>{formatDuration(session.duration)}</Text>
              </Box>
            </Box>
          ))}
        </Box>
      )}

      {/* Problem Characters */}
      {problemChars.length > 0 && (
        <Box
          borderStyle="single"
          borderColor="yellow"
          padding={1}
          marginBottom={1}
          flexDirection="column"
        >
          <Text bold color="yellow" marginBottom={1}>
            Most Problematic Characters
          </Text>

          <Box marginBottom={1}>
            {problemChars.map((item, i) => (
              <Box key={i} marginRight={2}>
                <Text color="red" bold>'{item.char}'</Text>
                <Text dimColor> ({item.count})</Text>
              </Box>
            ))}
          </Box>

          <Text dimColor>
            Focus on these characters to improve accuracy!
          </Text>
        </Box>
      )}

      {/* No data message */}
      {profile.totalTests === 0 && (
        <Box
          borderStyle="single"
          borderColor="gray"
          padding={1}
          marginBottom={1}
        >
          <Text dimColor>
            No statistics yet. Complete some typing tests to see your progress!
          </Text>
        </Box>
      )}

      {/* Navigation */}
      <Box
        borderStyle="single"
        borderColor="cyan"
        padding={1}
        marginBottom={1}
      >
        <Text>
          <Text color="yellow" bold>ESC</Text>
          <Text> - Back to results</Text>
        </Text>
      </Box>

      {/* Profile location info */}
      <Box>
        <Text dimColor>
          Data stored in: ~/.typing-trainer/profile.json
        </Text>
      </Box>
    </Box>
  );
}
