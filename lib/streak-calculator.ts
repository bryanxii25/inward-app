import { JournalEntry } from "./entry-context";

export interface StreakInfo {
  currentStreak: number;
  longestStreak: number;
  lastEntryDate: number | null;
  totalDays: number;
}

/**
 * Calculate the current journaling streak
 * A streak is consecutive days with at least one entry
 */
export function calculateStreak(entries: JournalEntry[]): StreakInfo {
  if (entries.length === 0) {
    return {
      currentStreak: 0,
      longestStreak: 0,
      lastEntryDate: null,
      totalDays: 0,
    };
  }

  // Get unique dates with entries
  const datesWithEntries = new Set<string>();
  entries.forEach((entry) => {
    const date = new Date(entry.createdAt);
    date.setHours(0, 0, 0, 0);
    datesWithEntries.add(date.getTime().toString());
  });

  const sortedDates = Array.from(datesWithEntries)
    .map((d) => parseInt(d))
    .sort((a, b) => b - a); // Sort descending (newest first)

  if (sortedDates.length === 0) {
    return {
      currentStreak: 0,
      longestStreak: 0,
      lastEntryDate: null,
      totalDays: 0,
    };
  }

  const lastEntryDate = sortedDates[0];
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayTime = today.getTime();

  // Check if last entry was today or yesterday
  const daysSinceLastEntry = Math.floor((todayTime - lastEntryDate) / (1000 * 60 * 60 * 24));
  const isStreakActive = daysSinceLastEntry <= 1;

  // Calculate current streak
  let currentStreak = 0;
  if (isStreakActive) {
    let expectedDate = lastEntryDate;
    for (let i = 0; i < sortedDates.length; i++) {
      if (sortedDates[i] === expectedDate) {
        currentStreak++;
        expectedDate -= 24 * 60 * 60 * 1000; // Go back one day
      } else {
        break;
      }
    }
  }

  // Calculate longest streak
  let longestStreak = 0;
  let tempStreak = 1;
  for (let i = 0; i < sortedDates.length - 1; i++) {
    const dayDiff = Math.floor((sortedDates[i] - sortedDates[i + 1]) / (1000 * 60 * 60 * 24));
    if (dayDiff === 1) {
      tempStreak++;
    } else {
      longestStreak = Math.max(longestStreak, tempStreak);
      tempStreak = 1;
    }
  }
  longestStreak = Math.max(longestStreak, tempStreak);

  return {
    currentStreak,
    longestStreak,
    lastEntryDate,
    totalDays: sortedDates.length,
  };
}

/**
 * Get a motivational message based on streak length
 */
export function getStreakMessage(streak: number): string {
  if (streak === 0) {
    return "Start your journaling journey today! 🌟";
  } else if (streak === 1) {
    return "Great start! Keep it going! 🚀";
  } else if (streak < 7) {
    return `${streak} days strong! You're building momentum! 💪`;
  } else if (streak < 30) {
    return `${streak} days! You're on fire! 🔥`;
  } else if (streak < 100) {
    return `${streak} days! You're unstoppable! ⭐`;
  } else {
    return `${streak} days! You're a journaling legend! 👑`;
  }
}

/**
 * Get streak emoji based on length
 */
export function getStreakEmoji(streak: number): string {
  if (streak === 0) return "📝";
  if (streak < 3) return "🌱";
  if (streak < 7) return "🌿";
  if (streak < 14) return "🌳";
  if (streak < 30) return "🔥";
  if (streak < 100) return "⭐";
  return "👑";
}
