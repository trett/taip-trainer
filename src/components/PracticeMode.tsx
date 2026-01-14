import React, { useState, useEffect } from 'react';
import { Box, Text, useInput } from 'ink';
import { calculateWPM, calculateAccuracy, trackErrors } from '../utils/stats.js';
import { generatePracticeText } from '../utils/textGenerator.js';
import { getTopProblemCharacters } from '../utils/storage.js';
import ProgressBar from './ProgressBar.tsx';

/**
 * PracticeMode Component
 * Typing practice focused on weak characters
 */
export default function PracticeMode({ profile, onComplete, onExit }) {
  // Get problem characters and generate practice text
  const problemChars = getTopProblemCharacters(profile, 5);
  const practiceChars = problemChars.map(p => p.char);

  const [text] = useState(() => generatePracticeText(practiceChars));
  const [userInput, setUserInput] = useState('');
  const [startTime, setStartTime] = useState(null);
  const [currentTime, setCurrentTime] = useState(Date.now());
  const [isComplete, setIsComplete] = useState(false);

  // Update current time every 100ms for live stats
  useEffect(() => {
    if (startTime && !isComplete) {
      const interval = setInterval(() => {
        setCurrentTime(Date.now());
      }, 100);
      return () => clearInterval(interval);
    }
  }, [startTime, isComplete]);

  // Handle keyboard input
  useInput((input, key) => {
    if (isComplete) return;

    // Start timer on first keypress
    if (!startTime) {
      setStartTime(Date.now());
    }

    // Handle ESC to exit
    if (key.escape) {
      onExit();
      return;
    }

    // Handle backspace
    if (key.backspace || key.delete) {
      setUserInput(prev => prev.slice(0, -1));
      return;
    }

    // Handle regular input
    if (input && !key.ctrl && !key.meta) {
      const newInput = userInput + input;
      setUserInput(newInput);

      // Check if test is complete
      if (newInput.length >= text.length) {
        completeTest(newInput);
      }
    }
  });

  // Complete the test and pass results
  const completeTest = (finalInput) => {
    setIsComplete(true);
    const duration = Date.now() - startTime;
    const errors = trackErrors(text, finalInput);
    const errorCount = errors.length;
    const wpm = calculateWPM(finalInput.length, duration / 1000);
    const accuracy = calculateAccuracy(text.length, errorCount);

    onComplete({
      text,
      userInput: finalInput,
      wpm,
      accuracy,
      errors: errorCount,
      duration,
      errorDetails: errors,
      timestamp: Date.now(),
      isPracticeMode: true,
      targetCharacters: practiceChars
    });
  };

  // Calculate live statistics
  const getElapsedSeconds = () => {
    if (!startTime) return 0;
    return Math.floor((currentTime - startTime) / 1000);
  };

  const getLiveWPM = () => {
    if (!startTime || userInput.length === 0) return 0;
    const elapsedSeconds = (currentTime - startTime) / 1000;
    return calculateWPM(userInput.length, elapsedSeconds);
  };

  const getLiveAccuracy = () => {
    if (userInput.length === 0) return 100;
    const errors = trackErrors(text.slice(0, userInput.length), userInput);
    return calculateAccuracy(userInput.length, errors.length);
  };

  const getLiveErrors = () => {
    if (userInput.length === 0) return 0;
    const errors = trackErrors(text.slice(0, userInput.length), userInput);
    return errors.length;
  };

  // Render each character with appropriate color
  const renderText = () => {
    return text.split('').map((char, i) => {
      const userChar = userInput[i];
      let color = 'gray';
      let bgColor = undefined;
      let bold = false;

      // Highlight target practice characters
      const isPracticeChar = practiceChars.includes(char.toLowerCase());

      if (i < userInput.length) {
        // Character has been typed
        if (userChar === char) {
          color = 'green';
        } else {
          color = 'white';
          bgColor = 'red';
        }
      } else if (i === userInput.length) {
        // Current cursor position
        color = 'white';
        bgColor = 'blue';
        bold = true;
      } else if (isPracticeChar) {
        // Highlight practice characters in yellow
        color = 'yellow';
      }

      return (
        <Text
          key={`char-${i}`}
          color={color}
          backgroundColor={bgColor}
          bold={bold}
        >
          {char}
        </Text>
      );
    });
  };

  return (
    <Box flexDirection="column" padding={1}>
      {/* Header */}
      <Box marginBottom={1}>
        <Text bold color="magenta">
          Practice Mode - Focus on Weak Characters
        </Text>
      </Box>

      {/* Target characters info */}
      <Box marginBottom={1}>
        <Text color="yellow">
          Targeting: {practiceChars.length > 0
            ? practiceChars.map(c => `'${c}'`).join(', ')
            : 'General practice'
          }
        </Text>
        <Text dimColor> (highlighted in yellow)</Text>
      </Box>

      {/* Target text with color highlighting */}
      <Box
        borderStyle="round"
        borderColor="magenta"
        padding={1}
        marginBottom={1}
        flexDirection="column"
      >
        <Text>{renderText()}</Text>
      </Box>

      {/* Live statistics bar */}
      <Box
        borderStyle="single"
        borderColor="yellow"
        padding={1}
        marginBottom={1}
      >
        <Box flexDirection="row" justifyContent="space-between" width="100%">
          <Box marginRight={3}>
            <Text color="cyan">WPM: </Text>
            <Text color="white" bold>{getLiveWPM()}</Text>
          </Box>
          <Box marginRight={3}>
            <Text color="cyan">Accuracy: </Text>
            <Text color="white" bold>{getLiveAccuracy()}%</Text>
          </Box>
          <Box marginRight={3}>
            <Text color="cyan">Errors: </Text>
            <Text color="white" bold>{getLiveErrors()}</Text>
          </Box>
          <Box>
            <Text color="cyan">Time: </Text>
            <Text color="white" bold>{getElapsedSeconds()}s</Text>
          </Box>
        </Box>
      </Box>

      {/* Progress indicator */}
      <Box marginBottom={1}>
        <ProgressBar
          current={userInput.length}
          total={text.length}
          width={40}
          showPercentage={true}
          showCount={true}
          label="Progress:"
          filledColor="magenta"
        />
      </Box>

      {/* Instructions */}
      <Box>
        <Text dimColor>
          Press <Text color="yellow">ESC</Text> to return to menu
        </Text>
      </Box>
    </Box>
  );
}
