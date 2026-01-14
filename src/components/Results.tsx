import React from 'react';
import { Box, Text, useInput } from 'ink';

/**
 * Results Component
 * Displays final typing test statistics
 */
export default function Results({ sessionStats, onRetry, onViewStats, onAnalyzeErrors, onExit }) {
  // Handle keyboard input for navigation
  useInput((input, key) => {
    // Check for 'r' or 'R' key (case insensitive)
    if (input && input.toLowerCase() === 'r') {
      onRetry();
    } else if (input && input.toLowerCase() === 's') {
      onViewStats();
    } else if (input && input.toLowerCase() === 'a') {
      onAnalyzeErrors();
    } else if (key.escape) {
      onExit();
    }
  }, { isActive: true });

  // Format duration from milliseconds to seconds
  const formatDuration = (ms) => {
    const seconds = Math.floor(ms / 1000);
    return `${seconds}s`;
  };

  // Determine performance level based on WPM
  const getPerformanceLevel = (wpm) => {
    if (wpm >= 60) return { text: 'Excellent!', color: 'green' };
    if (wpm >= 40) return { text: 'Good!', color: 'cyan' };
    if (wpm >= 20) return { text: 'Keep practicing!', color: 'yellow' };
    return { text: 'Keep going!', color: 'white' };
  };

  // Determine accuracy feedback
  const getAccuracyFeedback = (accuracy) => {
    if (accuracy >= 95) return { text: 'Perfect!', color: 'green' };
    if (accuracy >= 90) return { text: 'Great!', color: 'cyan' };
    if (accuracy >= 80) return { text: 'Good!', color: 'yellow' };
    return { text: 'Focus on accuracy!', color: 'white' };
  };

  const performance = getPerformanceLevel(sessionStats.wpm);
  const accuracyFeedback = getAccuracyFeedback(sessionStats.accuracy);

  return (
    <Box flexDirection="column" padding={1}>
      {/* Header */}
      <Box marginBottom={1}>
        <Text bold color="cyan">
          Test Complete!
        </Text>
      </Box>

      {/* Main statistics card */}
      <Box
        borderStyle="round"
        borderColor="green"
        padding={1}
        marginBottom={1}
        flexDirection="column"
      >
        {/* WPM */}
        <Box marginBottom={1}>
          <Box width={20}>
            <Text color="cyan">Words Per Minute:</Text>
          </Box>
          <Box>
            <Text bold color="white" fontSize={16}>
              {sessionStats.wpm} WPM
            </Text>
            <Text color={performance.color}> {performance.text}</Text>
          </Box>
        </Box>

        {/* Accuracy */}
        <Box marginBottom={1}>
          <Box width={20}>
            <Text color="cyan">Accuracy:</Text>
          </Box>
          <Box>
            <Text bold color="white">
              {sessionStats.accuracy}%
            </Text>
            <Text color={accuracyFeedback.color}> {accuracyFeedback.text}</Text>
          </Box>
        </Box>

        {/* Errors */}
        <Box marginBottom={1}>
          <Box width={20}>
            <Text color="cyan">Total Errors:</Text>
          </Box>
          <Box>
            <Text bold color="white">
              {sessionStats.errors}
            </Text>
          </Box>
        </Box>

        {/* Time taken */}
        <Box>
          <Box width={20}>
            <Text color="cyan">Time Taken:</Text>
          </Box>
          <Box>
            <Text bold color="white">
              {formatDuration(sessionStats.duration)}
            </Text>
          </Box>
        </Box>
      </Box>

      {/* Error breakdown if there are errors */}
      {sessionStats.errors > 0 && (
        <Box
          borderStyle="single"
          borderColor="yellow"
          padding={1}
          marginBottom={1}
          flexDirection="column"
        >
          <Text color="yellow" bold>
            Error Summary:
          </Text>
          <Text color="white">
            You made {sessionStats.errors} error{sessionStats.errors !== 1 ? 's' : ''} during this test.
          </Text>
          {sessionStats.errorDetails && sessionStats.errorDetails.length > 0 && (
            <Box marginTop={1} flexDirection="column">
              <Text dimColor>Most common mistakes:</Text>
              {sessionStats.errorDetails.slice(0, 5).map((error, i) => (
                <Text key={i} dimColor>
                  • Expected '<Text color="green">{error.expected}</Text>', typed '<Text color="red">{error.typed}</Text>' at position {error.position}
                </Text>
              ))}
              {sessionStats.errorDetails.length > 5 && (
                <Text dimColor>
                  ... and {sessionStats.errorDetails.length - 5} more
                </Text>
              )}
            </Box>
          )}
        </Box>
      )}

      {/* Navigation options */}
      <Box
        borderStyle="single"
        borderColor="cyan"
        padding={1}
        marginBottom={1}
        flexDirection="column"
      >
        <Text>
          <Text color="yellow" bold>R</Text>
          <Text> - Try again    </Text>
          <Text color="yellow" bold>S</Text>
          <Text> - View Statistics</Text>
        </Text>
        <Text>
          <Text color="yellow" bold>A</Text>
          <Text> - AI Analysis (Gemini)    </Text>
          <Text color="yellow" bold>ESC</Text>
          <Text> - Menu</Text>
        </Text>
      </Box>

      {/* Motivational message */}
      <Box>
        <Text dimColor>
          {sessionStats.wpm >= 60 && sessionStats.accuracy >= 95
            ? "Outstanding performance! You're a typing master!"
            : sessionStats.wpm >= 40 && sessionStats.accuracy >= 90
            ? "Great job! Keep practicing to improve even more."
            : "Every practice session makes you better. Keep it up!"}
        </Text>
      </Box>
    </Box>
  );
}
