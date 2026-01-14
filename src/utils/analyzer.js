/**
 * Advanced Error Pattern Analyzer
 * Detects common typing error patterns and provides insights
 */

// Adjacent keys on QWERTY keyboard
const adjacentKeys = {
  'q': ['w', 'a'],
  'w': ['q', 'e', 's', 'a'],
  'e': ['w', 'r', 'd', 's'],
  'r': ['e', 't', 'f', 'd'],
  't': ['r', 'y', 'g', 'f'],
  'y': ['t', 'u', 'h', 'g'],
  'u': ['y', 'i', 'j', 'h'],
  'i': ['u', 'o', 'k', 'j'],
  'o': ['i', 'p', 'l', 'k'],
  'p': ['o', '[', ';', 'l'],
  'a': ['q', 'w', 's', 'z'],
  's': ['a', 'w', 'e', 'd', 'z', 'x'],
  'd': ['s', 'e', 'r', 'f', 'x', 'c'],
  'f': ['d', 'r', 't', 'g', 'c', 'v'],
  'g': ['f', 't', 'y', 'h', 'v', 'b'],
  'h': ['g', 'y', 'u', 'j', 'b', 'n'],
  'j': ['h', 'u', 'i', 'k', 'n', 'm'],
  'k': ['j', 'i', 'o', 'l', 'm', ','],
  'l': ['k', 'o', 'p', ';', ',', '.'],
  'z': ['a', 's', 'x'],
  'x': ['z', 's', 'd', 'c'],
  'c': ['x', 'd', 'f', 'v'],
  'v': ['c', 'f', 'g', 'b'],
  'b': ['v', 'g', 'h', 'n'],
  'n': ['b', 'h', 'j', 'm'],
  'm': ['n', 'j', 'k', ','],
};

// Commonly confused character pairs
const confusedPairs = [
  ['a', 's'], ['s', 'd'], ['d', 'f'],
  ['j', 'k'], ['k', 'l'],
  ['e', 'r'], ['r', 't'],
  ['u', 'i'], ['i', 'o'],
  ['n', 'm'],
  [';', ':'], [',', '.'],
  ['1', '!'], ['2', '@'], ['3', '#'],
];

/**
 * Analyze errors and detect patterns
 */
export function analyzeErrorPatterns(errorDetails) {
  if (!errorDetails || errorDetails.length === 0) {
    return {
      patterns: [],
      adjacentKeyErrors: 0,
      shiftErrors: 0,
      transpositionErrors: 0,
      suggestions: []
    };
  }

  const analysis = {
    patterns: [],
    adjacentKeyErrors: 0,
    shiftErrors: 0,
    transpositionErrors: 0,
    doubleLetterErrors: 0,
    suggestions: []
  };

  // Count error types
  const errorCounts = {};
  const pairCounts = {};

  errorDetails.forEach(error => {
    const expected = error.expected?.toLowerCase();
    const typed = error.typed?.toLowerCase();

    if (!expected || !typed) return;

    // Count individual character errors
    errorCounts[expected] = (errorCounts[expected] || 0) + 1;

    // Check for adjacent key errors
    if (adjacentKeys[expected]?.includes(typed)) {
      analysis.adjacentKeyErrors++;
    }

    // Check for shift key errors (lowercase vs uppercase)
    if (error.expected !== error.typed &&
        error.expected?.toLowerCase() === error.typed?.toLowerCase()) {
      analysis.shiftErrors++;
    }

    // Track confusion pairs
    const pair = [expected, typed].sort().join('-');
    pairCounts[pair] = (pairCounts[pair] || 0) + 1;
  });

  // Identify most common error characters
  const sortedErrors = Object.entries(errorCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  if (sortedErrors.length > 0) {
    analysis.patterns.push({
      type: 'frequent_errors',
      description: `Most frequently mistyped: ${sortedErrors.map(([char, count]) => `'${char}' (${count}x)`).join(', ')}`
    });
  }

  // Identify common confusion pairs
  const sortedPairs = Object.entries(pairCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .filter(([_, count]) => count >= 2);

  if (sortedPairs.length > 0) {
    analysis.patterns.push({
      type: 'confusion_pairs',
      description: `Often confused: ${sortedPairs.map(([pair, count]) => `${pair.replace('-', '↔')} (${count}x)`).join(', ')}`
    });
  }

  // Adjacent key pattern
  if (analysis.adjacentKeyErrors > 0) {
    const percentage = Math.round((analysis.adjacentKeyErrors / errorDetails.length) * 100);
    analysis.patterns.push({
      type: 'adjacent_keys',
      description: `${analysis.adjacentKeyErrors} errors (${percentage}%) were adjacent key mistakes`
    });
    analysis.suggestions.push('Focus on finger placement - adjacent key errors suggest fingers drifting from home row');
  }

  // Shift key pattern
  if (analysis.shiftErrors > 0) {
    analysis.patterns.push({
      type: 'shift_errors',
      description: `${analysis.shiftErrors} errors were shift key related (wrong case)`
    });
    analysis.suggestions.push('Practice shift key timing - release shift before or after the letter key');
  }

  // General suggestions based on error count
  if (errorDetails.length > 10) {
    analysis.suggestions.push('Consider slowing down - accuracy is more important than speed');
  }

  if (errorDetails.length <= 3) {
    analysis.suggestions.push('Great accuracy! Focus on maintaining this while gradually increasing speed');
  }

  return analysis;
}

/**
 * Calculate per-character error rate from profile
 */
export function calculateCharacterErrorRates(profile) {
  if (!profile?.problemCharacters) return [];

  const totalTests = profile.totalTests || 1;

  return Object.entries(profile.problemCharacters)
    .map(([char, data]) => ({
      char,
      count: data.count,
      rate: (data.count / totalTests).toFixed(2),
      lastSeen: data.lastSeen
    }))
    .sort((a, b) => b.count - a.count);
}

/**
 * Detect improvement trends
 */
export function detectTrends(history) {
  if (!history || history.length < 5) {
    return { hasTrend: false, message: 'Need at least 5 tests to detect trends' };
  }

  const recent = history.slice(0, 5);
  const older = history.slice(5, 10);

  if (older.length < 3) {
    return { hasTrend: false, message: 'Need more history to detect trends' };
  }

  const recentAvgWPM = recent.reduce((sum, s) => sum + s.wpm, 0) / recent.length;
  const olderAvgWPM = older.reduce((sum, s) => sum + s.wpm, 0) / older.length;

  const recentAvgAcc = recent.reduce((sum, s) => sum + s.accuracy, 0) / recent.length;
  const olderAvgAcc = older.reduce((sum, s) => sum + s.accuracy, 0) / older.length;

  const wpmDiff = recentAvgWPM - olderAvgWPM;
  const accDiff = recentAvgAcc - olderAvgAcc;

  let trend = {
    hasTrend: true,
    wpm: {
      improving: wpmDiff > 0,
      change: Math.round(wpmDiff),
      percentage: Math.round((wpmDiff / olderAvgWPM) * 100)
    },
    accuracy: {
      improving: accDiff > 0,
      change: accDiff.toFixed(1),
      percentage: Math.round((accDiff / olderAvgAcc) * 100)
    },
    message: ''
  };

  // Generate message
  if (trend.wpm.improving && trend.accuracy.improving) {
    trend.message = `Great progress! WPM up ${trend.wpm.change} and accuracy up ${trend.accuracy.change}%`;
  } else if (trend.wpm.improving && !trend.accuracy.improving) {
    trend.message = `Speed improving (+${trend.wpm.change} WPM) but watch accuracy (${trend.accuracy.change}%)`;
  } else if (!trend.wpm.improving && trend.accuracy.improving) {
    trend.message = `Accuracy improving (+${trend.accuracy.change}%) - speed will follow with practice`;
  } else {
    trend.message = 'Keep practicing! Consistency is key to improvement';
  }

  return trend;
}

/**
 * Get personalized recommendations based on profile
 */
export function getRecommendations(profile) {
  const recommendations = [];

  if (!profile) return recommendations;

  // Based on average WPM
  if (profile.averageWPM < 30) {
    recommendations.push({
      priority: 'high',
      text: 'Focus on accuracy over speed - proper technique builds speed naturally'
    });
  } else if (profile.averageWPM < 50) {
    recommendations.push({
      priority: 'medium',
      text: 'Good foundation! Practice daily to break through the 50 WPM barrier'
    });
  } else if (profile.averageWPM >= 50) {
    recommendations.push({
      priority: 'low',
      text: 'Excellent speed! Challenge yourself with harder texts and special characters'
    });
  }

  // Based on accuracy
  if (profile.averageAccuracy < 90) {
    recommendations.push({
      priority: 'high',
      text: 'Accuracy needs work - slow down and focus on hitting the right keys'
    });
  } else if (profile.averageAccuracy >= 95) {
    recommendations.push({
      priority: 'low',
      text: 'Great accuracy! You can push for more speed without sacrificing precision'
    });
  }

  // Based on problem characters
  const problemCount = Object.keys(profile.problemCharacters || {}).length;
  if (problemCount > 10) {
    recommendations.push({
      priority: 'medium',
      text: 'Use Practice Mode to target your weak characters'
    });
  }

  // Based on test count
  if (profile.totalTests < 10) {
    recommendations.push({
      priority: 'medium',
      text: 'Keep practicing! More tests will help identify areas for improvement'
    });
  }

  return recommendations;
}
