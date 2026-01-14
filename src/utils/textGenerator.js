/**
 * Sample texts for typing practice
 * Mix of common phrases, programming snippets, and technical text
 * Varying difficulty levels
 */

const sampleTexts = [
  // Easy - Common phrases
  "The quick brown fox jumps over the lazy dog.",
  "Practice makes perfect when learning to type faster.",
  "A journey of a thousand miles begins with a single step.",
  "The best time to start was yesterday. The next best time is now.",

  // Medium - Longer sentences
  "Learning to type efficiently can significantly improve your productivity and make computer work much more enjoyable.",
  "In programming, attention to detail is crucial. A single misplaced semicolon can break your entire application.",
  "The art of writing good code is not about being clever, but about being clear and maintainable for future developers.",

  // Programming - JavaScript
  "const message = 'Hello, World!'; console.log(message);",
  "function calculateSum(a, b) { return a + b; }",
  "const users = data.filter(user => user.active).map(user => user.name);",
  "if (condition) { doSomething(); } else { doSomethingElse(); }",

  // Programming - Python
  "def fibonacci(n): return n if n <= 1 else fibonacci(n-1) + fibonacci(n-2)",
  "import numpy as np; data = np.array([1, 2, 3, 4, 5])",
  "for item in items: print(f'Processing {item}')",

  // Programming - General
  "git commit -m 'Fix bug in user authentication flow'",
  "npm install express mongoose dotenv cors",
  "docker run -d -p 8080:80 nginx:latest",
  "SELECT * FROM users WHERE created_at > '2024-01-01' ORDER BY id DESC;",

  // Technical documentation
  "The API returns a JSON response with status code 200 on success. Error responses include a detailed message field.",
  "To configure the application, create a .env file in the root directory and set the required environment variables.",
  "The algorithm has a time complexity of O(n log n) and space complexity of O(n), making it efficient for large datasets.",

  // Special characters and punctuation
  "Email format: user@example.com. Phone: (555) 123-4567. URL: https://example.com/path?query=value",
  "Common symbols: !@#$%^&*()_+-=[]{}|;':\",./<>?",
  "Path examples: /usr/local/bin, C:\\Program Files\\App, ~/Documents/file.txt",

  // Mixed difficulty with numbers
  "The year 2024 marks significant advances in AI technology, with models achieving 95% accuracy on benchmark tests.",
  "Array indices: arr[0], arr[1], arr[2]. Dictionary access: dict['key1'], dict['key2'].",

  // Longer technical passages
  "A RESTful API uses HTTP methods like GET, POST, PUT, and DELETE to perform CRUD operations. Each endpoint should be clearly documented with expected request and response formats.",
  "Modern web applications typically use a three-tier architecture: presentation layer for UI, application layer for business logic, and data layer for persistence.",
  "Version control systems like Git enable collaborative development by tracking changes, managing branches, and facilitating code reviews through pull requests.",

  // Code comments and documentation
  "// TODO: Refactor this function to improve performance and reduce code duplication",
  "/* This function validates user input before processing. Returns true if valid, false otherwise. */",

  // Command line examples
  "chmod +x script.sh && ./script.sh --verbose --output=results.txt",
  "curl -X POST https://api.example.com/data -H 'Content-Type: application/json' -d '{\"key\":\"value\"}'",
];

/**
 * Get a random text from the sample collection
 */
export function getRandomText() {
  const randomIndex = Math.floor(Math.random() * sampleTexts.length);
  return sampleTexts[randomIndex];
}

/**
 * Get all available texts (for debugging or selection)
 */
export function getAllTexts() {
  return [...sampleTexts];
}

/**
 * Get a text by difficulty level
 * @param {string} level - 'easy', 'medium', or 'hard'
 */
export function getTextByDifficulty(level) {
  const easyIndices = [0, 1, 2, 3];
  const mediumIndices = [4, 5, 6, 7, 8, 9];
  const hardIndices = [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24];

  let indices;
  switch (level) {
    case 'easy':
      indices = easyIndices;
      break;
    case 'medium':
      indices = mediumIndices;
      break;
    case 'hard':
      indices = hardIndices;
      break;
    default:
      return getRandomText();
  }

  const randomIndex = indices[Math.floor(Math.random() * indices.length)];
  return sampleTexts[randomIndex];
}

/**
 * Practice texts targeting specific characters
 */
const practiceTextsMap = {
  // Common problem characters
  'a': [
    "Amanda always amazes audiences at annual art awards.",
    "An amazing array of apples appeared at the market.",
    "Ask Anna about her amazing academic achievements."
  ],
  's': [
    "Susan sells seashells by the seashore silently.",
    "Six slippery snails slid slowly southward.",
    "She sees stars shining softly in summer skies."
  ],
  'd': [
    "David decided to dedicate his days to dancing.",
    "Dogs dig deep holes during dry dusty days.",
    "Dancing demonstrates dedication and discipline daily."
  ],
  'f': [
    "Fifty five firefighters fought fierce flames fearlessly.",
    "Fresh fish from the fjord filled the freezer.",
    "Four friendly foxes found food in the forest."
  ],
  'e': [
    "Every evening eleven elves enter the elevator.",
    "Excellent engineers execute elegant experiments efficiently.",
    "Even elephants enjoy eating excellent edibles."
  ],
  'r': [
    "Roger ran rapidly around the rural roads.",
    "Rare red roses rest in the royal garden.",
    "Regular practice rapidly improves your typing rate."
  ],
  't': [
    "Twenty two tigers took turns telling tales.",
    "The talented teacher taught typing to teenagers.",
    "Today's technology transforms traditional tasks tremendously."
  ],
  // Special characters
  ';': [
    "First step; second step; third step; final step.",
    "Read; write; execute; repeat; succeed; celebrate.",
    "Plan; code; test; deploy; monitor; iterate."
  ],
  ':': [
    "Time: 10:30 AM. Location: Room 101. Status: Ready.",
    "Error: Connection failed. Solution: Check network.",
    "Input: data.json. Output: results.csv. Format: UTF-8."
  ],
  ',': [
    "Apples, oranges, bananas, grapes, and melons.",
    "First, second, third, fourth, and finally fifth.",
    "Read, write, speak, listen, and practice daily."
  ],
  '.': [
    "Stop. Look. Listen. Think. Act. Learn. Repeat.",
    "Code works. Tests pass. Build succeeds. Deploy now.",
    "One step. Two steps. Three steps. Keep going."
  ],
  // Numbers
  '1': [
    "On January 1, 2021, we shipped version 1.1.1.",
    "Item 1 costs $11. Item 11 costs $111.",
    "Page 1, line 1, column 1 contains the answer."
  ],
  '2': [
    "2 plus 2 equals 4. 22 plus 22 equals 44.",
    "Room 202 is on the 2nd floor, building 2.",
    "The 2022 report shows 22% growth in Q2."
  ],
  // Shift key characters
  '!': [
    "Wow! Amazing! Incredible! Fantastic! Excellent!",
    "Warning! Error! Alert! Notice! Important!",
    "Yes! No! Maybe! Help! Stop! Go! Now!"
  ],
  '@': [
    "Email me at user@example.com or admin@test.org.",
    "Contact: john@mail.com, jane@work.com, info@site.org.",
    "Send to support@company.com or sales@business.net."
  ],
  // Adjacent key pairs (common mistakes)
  'default': [
    "The quick brown fox jumps over the lazy dog.",
    "Pack my box with five dozen liquor jugs.",
    "How vexingly quick daft zebras jump!",
    "Sphinx of black quartz, judge my vow.",
    "Two driven jocks help fax my big quiz."
  ]
};

/**
 * Generate practice text focusing on specific problem characters
 * @param {string[]} problemChars - Array of characters to focus on
 * @returns {string} Practice text targeting those characters
 */
export function generatePracticeText(problemChars = []) {
  if (!problemChars || problemChars.length === 0) {
    // Return a random pangram if no specific characters
    const defaults = practiceTextsMap['default'];
    return defaults[Math.floor(Math.random() * defaults.length)];
  }

  // Collect practice texts for all problem characters
  const relevantTexts = [];

  problemChars.forEach(char => {
    const lowerChar = char.toLowerCase();
    if (practiceTextsMap[lowerChar]) {
      relevantTexts.push(...practiceTextsMap[lowerChar]);
    }
  });

  // If no specific texts found, use defaults
  if (relevantTexts.length === 0) {
    const defaults = practiceTextsMap['default'];
    return defaults[Math.floor(Math.random() * defaults.length)];
  }

  // Return a random text from the relevant collection
  return relevantTexts[Math.floor(Math.random() * relevantTexts.length)];
}
