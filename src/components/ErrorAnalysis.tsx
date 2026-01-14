import React, { useState, useEffect } from 'react';
import { Box, Text, useInput } from 'ink';
import { analyzeErrors } from '../api/gemini.js';
import { LoadingSpinner } from './ProgressBar.tsx';

/**
 * ErrorAnalysis Component
 * Displays AI-powered error analysis and recommendations
 */
export default function ErrorAnalysis({ sessionStats, onBack, onSavePracticeTexts }) {
  const [analysis, setAnalysis] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Handle keyboard input for navigation
  useInput((input, key) => {
    if (key.escape) {
      onBack();
    } else if (input && input.toLowerCase() === 's' && analysis?.data) {
      // Save practice texts to profile
      if (onSavePracticeTexts && analysis.data.practice_texts) {
        onSavePracticeTexts(analysis.data.practice_texts);
      }
    }
  }, { isActive: !isLoading });

  // Fetch AI analysis on mount
  useEffect(() => {
    const fetchAnalysis = async () => {
      setIsLoading(true);
      setError(null);

      const result = await analyzeErrors(sessionStats);

      if (result.success) {
        setAnalysis(result);
      } else {
        setError(result.error);
        // Use fallback analysis
        setAnalysis({ success: false, data: result.fallback });
      }

      setIsLoading(false);
    };

    fetchAnalysis();
  }, [sessionStats]);

  // Loading state
  if (isLoading) {
    return (
      <Box flexDirection="column" padding={1}>
        <Box marginBottom={1}>
          <Text bold color="cyan">
            AI Error Analysis
          </Text>
        </Box>

        <Box
          borderStyle="round"
          borderColor="cyan"
          padding={1}
          flexDirection="column"
          alignItems="center"
        >
          <LoadingSpinner text="Analyzing your typing patterns with Gemini AI..." />
          <Text dimColor marginTop={1}>This may take a few seconds</Text>
        </Box>
      </Box>
    );
  }

  // Error state (but show fallback)
  const displayData = analysis?.data;
  const isUsingFallback = !analysis?.success;

  return (
    <Box flexDirection="column" padding={1}>
      {/* Header */}
      <Box marginBottom={1}>
        <Text bold color="cyan">
          AI Error Analysis {isUsingFallback && <Text color="yellow">(Offline Mode)</Text>}
        </Text>
      </Box>

      {/* Error message if API failed */}
      {error && (
        <Box
          borderStyle="single"
          borderColor="red"
          padding={1}
          marginBottom={1}
        >
          <Text color="red" bold>⚠️ API Connection Issue</Text>
          <Text color="white" marginTop={1}>{error}</Text>
          <Text dimColor marginTop={1}>Using fallback analysis instead.</Text>
        </Box>
      )}

      {/* Pattern Analysis */}
      {displayData?.patterns && displayData.patterns.length > 0 && (
        <Box
          borderStyle="round"
          borderColor="yellow"
          padding={1}
          marginBottom={1}
          flexDirection="column"
        >
          <Text bold color="yellow" marginBottom={1}>
            📊 Error Patterns
          </Text>
          {displayData.patterns.map((pattern, i) => (
            <Box key={i} marginBottom={i < displayData.patterns.length - 1 ? 1 : 0}>
              <Text color="white">• {pattern}</Text>
            </Box>
          ))}
        </Box>
      )}

      {/* Likely Causes */}
      {displayData?.causes && displayData.causes.length > 0 && (
        <Box
          borderStyle="single"
          borderColor="cyan"
          padding={1}
          marginBottom={1}
          flexDirection="column"
        >
          <Text bold color="cyan" marginBottom={1}>
            🔍 Likely Causes
          </Text>
          {displayData.causes.map((cause, i) => (
            <Box key={i} marginBottom={i < displayData.causes.length - 1 ? 1 : 0}>
              <Text color="white">• {cause}</Text>
            </Box>
          ))}
        </Box>
      )}

      {/* Practice Texts */}
      {displayData?.practice_texts && displayData.practice_texts.length > 0 && (
        <Box
          borderStyle="round"
          borderColor="green"
          padding={1}
          marginBottom={1}
          flexDirection="column"
        >
          <Text bold color="green" marginBottom={1}>
            ✍️  Personalized Practice Exercises
          </Text>
          {displayData.practice_texts.map((text, i) => (
            <Box key={i} marginBottom={1} flexDirection="column">
              <Text color="yellow">Exercise {i + 1}:</Text>
              <Text color="white" italic>"{text}"</Text>
            </Box>
          ))}
        </Box>
      )}

      {/* Tips */}
      {displayData?.tips && displayData.tips.length > 0 && (
        <Box
          borderStyle="single"
          borderColor="magenta"
          padding={1}
          marginBottom={1}
          flexDirection="column"
        >
          <Text bold color="magenta" marginBottom={1}>
            💡 Tips for Improvement
          </Text>
          {displayData.tips.map((tip, i) => (
            <Box key={i} marginBottom={i < displayData.tips.length - 1 ? 1 : 0}>
              <Text color="white">• {tip}</Text>
            </Box>
          ))}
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
          {displayData?.practice_texts && (
            <>
              <Text>    </Text>
              <Text color="yellow" bold>S</Text>
              <Text> - Save practice texts</Text>
            </>
          )}
        </Text>
      </Box>

      {/* Powered by message */}
      <Box>
        <Text dimColor>
          {isUsingFallback
            ? '⚡ Local analysis (set GEMINI_API_KEY for AI-powered insights)'
            : '🤖 Powered by Google Gemini AI (gemini-2.5-flash)'
          }
        </Text>
      </Box>
    </Box>
  );
}
