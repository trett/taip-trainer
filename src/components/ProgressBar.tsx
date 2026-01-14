import React from 'react';
import { Box, Text } from 'ink';

/**
 * ProgressBar Component
 * Visual progress indicator with customizable appearance
 */

interface ProgressBarProps {
  current: number;
  total: number;
  width?: number;
  showPercentage?: boolean;
  showCount?: boolean;
  filledChar?: string;
  emptyChar?: string;
  filledColor?: string;
  emptyColor?: string;
  label?: string;
}

export default function ProgressBar({
  current,
  total,
  width = 30,
  showPercentage = true,
  showCount = false,
  filledChar = '█',
  emptyChar = '░',
  filledColor = 'green',
  emptyColor = 'gray',
  label = '',
}: ProgressBarProps) {
  // Calculate progress
  const percentage = total > 0 ? Math.min(100, Math.round((current / total) * 100)) : 0;
  const filledWidth = Math.round((percentage / 100) * width);
  const emptyWidth = width - filledWidth;

  // Generate bar characters
  const filledBar = filledChar.repeat(filledWidth);
  const emptyBar = emptyChar.repeat(emptyWidth);

  // Determine color based on progress
  const getProgressColor = () => {
    if (percentage >= 100) return 'green';
    if (percentage >= 75) return 'cyan';
    if (percentage >= 50) return 'yellow';
    if (percentage >= 25) return 'white';
    return filledColor;
  };

  return (
    <Box>
      {label && (
        <Box marginRight={1}>
          <Text color="cyan">{label}</Text>
        </Box>
      )}
      <Box>
        <Text color={getProgressColor()}>{filledBar}</Text>
        <Text color={emptyColor}>{emptyBar}</Text>
      </Box>
      {showPercentage && (
        <Box marginLeft={1}>
          <Text color="white" bold>{percentage}%</Text>
        </Box>
      )}
      {showCount && (
        <Box marginLeft={1}>
          <Text dimColor>({current}/{total})</Text>
        </Box>
      )}
    </Box>
  );
}

/**
 * Loading spinner component
 */
export function LoadingSpinner({ text = 'Loading...' }) {
  const [frame, setFrame] = React.useState(0);
  const frames = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];

  React.useEffect(() => {
    const interval = setInterval(() => {
      setFrame(prev => (prev + 1) % frames.length);
    }, 80);
    return () => clearInterval(interval);
  }, []);

  return (
    <Box>
      <Text color="cyan">{frames[frame]} </Text>
      <Text>{text}</Text>
    </Box>
  );
}

/**
 * Stats bar for displaying multiple metrics
 */
export function StatsBar({ stats }: { stats: Array<{ label: string; value: string | number; color?: string }> }) {
  return (
    <Box flexDirection="row" justifyContent="space-between">
      {stats.map((stat, index) => (
        <Box key={index} marginRight={index < stats.length - 1 ? 3 : 0}>
          <Text color="cyan">{stat.label}: </Text>
          <Text color={stat.color || 'white'} bold>{stat.value}</Text>
        </Box>
      ))}
    </Box>
  );
}
