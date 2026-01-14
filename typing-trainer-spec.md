# CLI Typing Trainer with AI Analysis - Project Specification

## Project Overview
Build a terminal-based typing trainer application using React Ink that analyzes typing errors with AI and generates personalized practice exercises.

## Technology Stack
- **Framework**: React Ink (CLI interface)
- **Runtime**: Node.js (v18+)
- **AI Integration**: Anthropic API (Claude)
- **Language**: JavaScript/ES Modules

## Project Structure
```
typing-trainer/
├── package.json
├── index.js (entry point)
├── src/
│   ├── App.js (main component)
│   ├── components/
│   │   ├── TypingTest.js
│   │   ├── Results.js
│   │   ├── Menu.js
│   │   └── ProgressBar.js
│   ├── utils/
│   │   ├── analyzer.js (error pattern analysis)
│   │   ├── textGenerator.js (sample texts)
│   │   └── stats.js (WPM, accuracy calculations)
│   └── api/
│       └── claude.js (Anthropic API integration)
└── README.md
```

## Core Features

### 1. Main Menu
- Start New Test
- View Statistics
- Practice Weak Characters
- Settings
- Exit

### 2. Typing Test Component
**Display:**
- Sample text to type (scrollable for long texts)
- User input area with real-time highlighting
  - Correct characters: green
  - Incorrect characters: red background
  - Current position: cursor indicator
- Live statistics bar:
  - Current WPM
  - Accuracy %
  - Time elapsed
  - Errors count

**Functionality:**
- Capture keyboard input character by character
- Compare with expected text in real-time
- Track timing for WPM calculation
- Record all errors with context (what was typed vs what was expected)
- Handle backspace for corrections
- Complete test on finish or ESC to exit

### 3. Results Screen
**Display:**
- Final WPM (Words Per Minute)
- Accuracy percentage
- Total errors
- Time taken
- Error breakdown by character/pattern

**Actions:**
- Analyze errors with AI (press 'A')
- Try again (press 'R')
- Return to menu (press 'M')

### 4. AI Error Analysis
**Trigger:** After completing a test or manually requested

**AI Prompt Structure:**
```
Analyze these typing errors from a typing test:

Original text: [text]
User typed: [typed_text]
Errors: [error_list with context]

Provide:
1. Pattern analysis (which characters/combinations are problematic)
2. Likely causes (finger positioning, similar keys, etc.)
3. 3 personalized practice sentences focusing on the problem areas
4. Tips for improvement

Return as JSON:
{
  "patterns": ["string"],
  "causes": ["string"],
  "practice_texts": ["string", "string", "string"],
  "tips": ["string"]
}
```

**Implementation:**
- Call Anthropic API with error data
- Parse JSON response
- Display analysis in formatted view
- Save practice texts for future use

### 5. Adaptive Practice Mode
- Generate texts focusing on frequently mistyped characters
- Increase difficulty gradually
- Track improvement over time

## Data Structures

### Error Tracking
```javascript
{
  character: 'a',
  expected: 'a',
  typed: 's',
  context: 'the cat',  // 5 chars before and after
  timestamp: Date.now(),
  position: 42
}
```

### Session Stats
```javascript
{
  text: "sample text...",
  userInput: "sampl text...",
  wpm: 45,
  accuracy: 92.5,
  errors: 8,
  duration: 60000, // milliseconds
  errorDetails: [/* error objects */],
  timestamp: Date.now()
}
```

### User Profile (persistent)
```javascript
{
  totalTests: 50,
  averageWPM: 45,
  averageAccuracy: 93,
  problemCharacters: {
    'a': { count: 15, lastSeen: timestamp },
    's': { count: 12, lastSeen: timestamp }
  },
  history: [/* recent sessions */]
}
```

## Technical Implementation Details

### 1. React Ink Setup
```javascript
// index.js
#!/usr/bin/env node
import React from 'react';
import { render } from 'ink';
import App from './src/App.js';

render(<App />);
```

### 2. Input Handling
- Use Ink's `useInput` hook for keyboard capture
- Implement debouncing for performance
- Handle special keys (Backspace, Enter, ESC)

### 3. State Management
- Use React hooks (useState, useEffect, useReducer)
- Maintain:
  - Current screen/mode
  - Test state (text, user input, cursor position)
  - Live statistics
  - Error log
  - User profile

### 4. API Integration
```javascript
// src/api/claude.js
export async function analyzeErrors(errorData) {
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      messages: [{
        role: "user",
        content: `Analyze these typing errors... [prompt]`
      }],
    })
  });
  
  const data = await response.json();
  return JSON.parse(data.content[0].text);
}
```

### 5. Calculations

**WPM Formula:**
```javascript
const calculateWPM = (characters, timeInSeconds) => {
  const words = characters / 5; // Standard: 5 chars = 1 word
  const minutes = timeInSeconds / 60;
  return Math.round(words / minutes);
};
```

**Accuracy Formula:**
```javascript
const calculateAccuracy = (totalChars, errors) => {
  return ((totalChars - errors) / totalChars * 100).toFixed(1);
};
```

## UI/UX Requirements

### Color Scheme
- Correct text: green
- Incorrect text: red background, white text
- Cursor: inverse/highlighted
- Stats: cyan/blue
- Headers: bold white
- Errors: yellow

### Responsive Layout
- Adapt to terminal width
- Wrap text appropriately
- Clear screen transitions
- Loading indicators for API calls

### Navigation
- Arrow keys for menu navigation
- Tab to switch sections
- ESC to go back
- Enter to confirm
- Keyboard shortcuts clearly displayed

## Sample Texts Database
Include variety:
- Programming-related texts (with special characters)
- Common English phrases
- Technical documentation snippets
- User-uploaded custom texts (future)

Start with 20-30 pre-written samples of varying difficulty.

## Persistence
- Store user profile in `~/.typing-trainer/profile.json`
- Save last 20 sessions
- Track long-term progress

## Error Handling
- Graceful API failures (show cached suggestions)
- Handle terminal resize events
- Validate user input
- Catch and display errors in user-friendly way

## Performance Considerations
- Debounce rapid keystrokes
- Limit API calls (max 1 per test completion)
- Lazy load historical data
- Efficient re-rendering (React.memo where appropriate)

## Testing Strategy
- Manual testing for keyboard input
- Test error analysis with various error patterns
- Verify calculations (WPM, accuracy)
- Test edge cases (empty input, special characters)

## Future Enhancements (v2)
- Multi-language support
- Multiplayer racing mode
- Leaderboards (shared storage)
- Custom themes
- Sound effects toggle
- Export statistics

## Installation & Usage

### Setup
```bash
npm install
npm link  # Makes it globally available
```

### Run
```bash
typing-trainer
# or
npm start
```

## Success Criteria
1. ✅ User can complete a typing test with real-time feedback
2. ✅ Accurate WPM and accuracy calculations
3. ✅ AI successfully analyzes errors and provides insights
4. ✅ Personalized practice texts generated
5. ✅ Statistics persist across sessions
6. ✅ Smooth, responsive terminal UI
7. ✅ No crashes on normal usage

## Development Notes for Claude Code
- Start with basic typing test functionality
- Add AI integration once core works
- Iteratively improve UI/UX
- Test each feature thoroughly before moving on
- Keep code modular and well-commented
- Use ES modules throughout
- Handle all async operations properly

---

**Version:** 1.0  
**Last Updated:** January 2026  
**Target Completion:** 3-5 development sessions