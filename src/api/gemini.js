import { GoogleGenerativeAI } from '@google/generative-ai';

/**
 * Initialize Gemini AI with API key from environment
 */
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error('GEMINI_API_KEY environment variable is not set');
  }

  return new GoogleGenerativeAI(apiKey);
}

/**
 * Build the prompt for error analysis
 */
function buildPrompt(sessionStats) {
  const { text, userInput, errorDetails } = sessionStats;

  let errorList = '';
  if (errorDetails && errorDetails.length > 0) {
    errorList = errorDetails
      .slice(0, 20) // Limit to first 20 errors
      .map(error =>
        `- Position ${error.position}: Expected '${error.expected}', typed '${error.typed}' (context: "${error.context}")`
      )
      .join('\n');
  } else {
    errorList = '- No detailed errors available';
  }

  return `Analyze these typing errors from a typing test:

Original text: "${text.substring(0, 200)}${text.length > 200 ? '...' : ''}"
User typed: "${userInput.substring(0, 200)}${userInput.length > 200 ? '...' : ''}"

Errors (${errorDetails?.length || 0} total):
${errorList}

Provide:
1. Pattern analysis (which characters/combinations are problematic)
2. Likely causes (finger positioning, similar keys, etc.)
3. 3 personalized practice sentences focusing on the problem areas
4. Tips for improvement

Return ONLY valid JSON in this exact format:
{
  "patterns": ["string"],
  "causes": ["string"],
  "practice_texts": ["string", "string", "string"],
  "tips": ["string"]
}`;
}

/**
 * Generate fallback analysis when API fails
 */
function generateFallbackAnalysis(sessionStats) {
  const { errorDetails } = sessionStats;

  // Count most common error characters
  const errorCounts = {};
  if (errorDetails && errorDetails.length > 0) {
    errorDetails.forEach(error => {
      const char = error.expected;
      errorCounts[char] = (errorCounts[char] || 0) + 1;
    });
  }

  const topErrors = Object.entries(errorCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([char]) => char);

  return {
    patterns: [
      errorDetails?.length > 0
        ? `You made ${errorDetails.length} errors. Most common: ${topErrors.join(', ')}`
        : 'No significant patterns detected'
    ],
    causes: [
      'Unable to analyze with AI (network or API error)',
      'Common causes include: finger positioning, similar keys, typing too fast'
    ],
    practice_texts: [
      sessionStats.text.substring(0, 100),
      'The quick brown fox jumps over the lazy dog.',
      'Practice makes perfect when learning to type.'
    ],
    tips: [
      'Focus on accuracy over speed',
      'Keep practicing regularly',
      'Pay attention to finger positioning'
    ]
  };
}

/**
 * Analyze typing errors using Gemini AI
 * @param {Object} sessionStats - Session statistics with error details
 * @returns {Promise<Object>} Analysis result
 */
export async function analyzeErrors(sessionStats) {
  try {
    // Check if API key is available
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return {
        success: false,
        error: 'GEMINI_API_KEY environment variable is not set. Please set it to use AI analysis.',
        fallback: generateFallbackAnalysis(sessionStats)
      };
    }

    // Initialize Gemini client
    const genAI = getGeminiClient();

    // Use gemini-2.5-flash (lightweight model)
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

    // Build the prompt
    const prompt = buildPrompt(sessionStats);

    // Generate content
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Parse JSON response
    // Remove markdown code blocks if present
    let jsonText = text.trim();
    if (jsonText.startsWith('```json')) {
      jsonText = jsonText.replace(/```json\n?/g, '').replace(/```\n?/g, '');
    } else if (jsonText.startsWith('```')) {
      jsonText = jsonText.replace(/```\n?/g, '');
    }

    const analysis = JSON.parse(jsonText);

    // Validate response structure
    if (!analysis.patterns || !analysis.causes || !analysis.practice_texts || !analysis.tips) {
      throw new Error('Invalid response structure from API');
    }

    return {
      success: true,
      data: analysis
    };

  } catch (error) {
    // Log full error for debugging
    console.error('Gemini API error:', error);

    return {
      success: false,
      error: `API Error: ${error.message || error.toString()}`,
      fallback: generateFallbackAnalysis(sessionStats)
    };
  }
}

/**
 * Test the Gemini API connection
 */
export async function testConnection() {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return { success: false, error: 'API key not set' };
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

    const result = await model.generateContent('Hello');
    await result.response;

    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
}
