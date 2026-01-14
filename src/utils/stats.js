/**
 * Calculate Words Per Minute (WPM)
 * Formula: (characters / 5) / (seconds / 60)
 * Standard: 5 characters = 1 word
 */
export function calculateWPM(characters, timeInSeconds) {
  if (timeInSeconds === 0) return 0;
  const words = characters / 5;
  const minutes = timeInSeconds / 60;
  return Math.round(words / minutes);
}

/**
 * Calculate Accuracy percentage
 * Formula: ((total - errors) / total) * 100
 */
export function calculateAccuracy(totalChars, errors) {
  if (totalChars === 0) return 100;
  return parseFloat(((totalChars - errors) / totalChars * 100).toFixed(1));
}

/**
 * Track errors during typing
 * Returns array of error objects with context
 */
export function trackErrors(originalText, userInput) {
  const errors = [];
  const minLength = Math.min(originalText.length, userInput.length);

  for (let i = 0; i < minLength; i++) {
    if (originalText[i] !== userInput[i]) {
      errors.push({
        position: i,
        expected: originalText[i],
        typed: userInput[i],
        context: getContext(originalText, i, 5),
        timestamp: Date.now()
      });
    }
  }

  return errors;
}

/**
 * Get context around a position (5 chars before and after)
 */
function getContext(text, position, radius) {
  const start = Math.max(0, position - radius);
  const end = Math.min(text.length, position + radius + 1);
  return text.substring(start, end);
}
