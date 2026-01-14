import fs from 'fs/promises';
import path from 'path';
import os from 'os';

const PROFILE_DIR = path.join(os.homedir(), '.typing-trainer');
const PROFILE_PATH = path.join(PROFILE_DIR, 'profile.json');

/**
 * Get the path to the user profile directory
 */
export function getUserProfilePath() {
  return PROFILE_PATH;
}

/**
 * Ensure the profile directory exists
 */
export async function ensureDirectoryExists() {
  try {
    await fs.mkdir(PROFILE_DIR, { recursive: true });
  } catch (error) {
    // Directory might already exist, ignore error
  }
}

/**
 * Get default profile structure
 */
function getDefaultProfile() {
  return {
    totalTests: 0,
    averageWPM: 0,
    averageAccuracy: 0,
    problemCharacters: {},
    history: [],
    practiceTexts: [],
    createdAt: Date.now()
  };
}

/**
 * Load user profile from disk
 * Returns default profile if file doesn't exist or is corrupted
 */
export async function loadProfile() {
  try {
    const data = await fs.readFile(PROFILE_PATH, 'utf-8');
    const profile = JSON.parse(data);

    // Validate profile structure
    if (!profile.history) profile.history = [];
    if (!profile.problemCharacters) profile.problemCharacters = {};
    if (!profile.practiceTexts) profile.practiceTexts = [];

    return profile;
  } catch (error) {
    // File doesn't exist or is corrupted, return default
    return getDefaultProfile();
  }
}

/**
 * Save user profile to disk
 */
export async function saveProfile(profile) {
  try {
    await ensureDirectoryExists();
    await fs.writeFile(
      PROFILE_PATH,
      JSON.stringify(profile, null, 2),
      'utf-8'
    );
    return true;
  } catch (error) {
    console.error('Failed to save profile:', error.message);
    return false;
  }
}

/**
 * Update profile with new session stats
 */
export function updateProfileWithSession(profile, sessionStats) {
  const updatedProfile = { ...profile };

  // Increment total tests
  updatedProfile.totalTests += 1;

  // Calculate new averages
  const totalTests = updatedProfile.totalTests;
  const prevWPMSum = updatedProfile.averageWPM * (totalTests - 1);
  const prevAccuracySum = updatedProfile.averageAccuracy * (totalTests - 1);

  updatedProfile.averageWPM = Math.round((prevWPMSum + sessionStats.wpm) / totalTests);
  updatedProfile.averageAccuracy = parseFloat(
    ((prevAccuracySum + sessionStats.accuracy) / totalTests).toFixed(1)
  );

  // Add to history (keep last 20 sessions)
  const historyEntry = {
    wpm: sessionStats.wpm,
    accuracy: sessionStats.accuracy,
    errors: sessionStats.errors,
    duration: sessionStats.duration,
    timestamp: sessionStats.timestamp
  };

  updatedProfile.history = [historyEntry, ...updatedProfile.history].slice(0, 20);

  // Update problem characters
  if (sessionStats.errorDetails && sessionStats.errorDetails.length > 0) {
    sessionStats.errorDetails.forEach(error => {
      const char = error.expected;
      if (!updatedProfile.problemCharacters[char]) {
        updatedProfile.problemCharacters[char] = { count: 0, lastSeen: 0 };
      }
      updatedProfile.problemCharacters[char].count += 1;
      updatedProfile.problemCharacters[char].lastSeen = Date.now();
    });
  }

  return updatedProfile;
}

/**
 * Get top problem characters sorted by count
 */
export function getTopProblemCharacters(profile, limit = 10) {
  const chars = Object.entries(profile.problemCharacters || {});
  return chars
    .sort((a, b) => b[1].count - a[1].count)
    .slice(0, limit)
    .map(([char, data]) => ({ char, count: data.count, lastSeen: data.lastSeen }));
}

/**
 * Clear profile history (for testing or reset)
 */
export async function clearProfile() {
  try {
    const defaultProfile = getDefaultProfile();
    await saveProfile(defaultProfile);
    return true;
  } catch (error) {
    return false;
  }
}
