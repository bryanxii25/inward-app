import { describe, it, expect } from "vitest";
import { calculateStreak, getStreakMessage, getStreakEmoji } from "./streak-calculator";
import { JournalEntry } from "./entry-context";

describe("Streak Calculator", () => {
  describe("calculateStreak", () => {
    it("should return zero streak for empty entries", () => {
      const result = calculateStreak([]);
      expect(result.currentStreak).toBe(0);
      expect(result.longestStreak).toBe(0);
      expect(result.totalDays).toBe(0);
    });

    it("should calculate single day streak", () => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const entries: JournalEntry[] = [
        {
          id: "1",
          type: "text",
          content: "Test",
          createdAt: today.getTime(),
          updatedAt: today.getTime(),
        },
      ];

      const result = calculateStreak(entries);
      expect(result.currentStreak).toBe(1);
      expect(result.longestStreak).toBe(1);
      expect(result.totalDays).toBe(1);
    });

    it("should calculate consecutive day streak", () => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const entries: JournalEntry[] = [];

      // Create 5 consecutive days of entries
      for (let i = 0; i < 5; i++) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        entries.push({
          id: `${i}`,
          type: "text",
          content: "Test",
          createdAt: date.getTime(),
          updatedAt: date.getTime(),
        });
      }

      const result = calculateStreak(entries);
      expect(result.currentStreak).toBe(5);
      expect(result.longestStreak).toBe(5);
      expect(result.totalDays).toBe(5);
    });

    it("should reset streak if there's a gap", () => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const entries: JournalEntry[] = [];

      // Create 2 consecutive days
      for (let i = 0; i < 2; i++) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        entries.push({
          id: `${i}`,
          type: "text",
          content: "Test",
          createdAt: date.getTime(),
          updatedAt: date.getTime(),
        });
      }

      // Skip a day and add one more
      const gapDate = new Date(today);
      gapDate.setDate(gapDate.getDate() - 3);
      entries.push({
        id: "gap",
        type: "text",
        content: "Test",
        createdAt: gapDate.getTime(),
        updatedAt: gapDate.getTime(),
      });

      const result = calculateStreak(entries);
      expect(result.currentStreak).toBe(2); // Current streak is 2 (today and yesterday)
      expect(result.longestStreak).toBe(2); // Longest is also 2
    });

    it("should handle multiple entries on same day", () => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const entries: JournalEntry[] = [
        {
          id: "1",
          type: "text",
          content: "Test 1",
          createdAt: today.getTime(),
          updatedAt: today.getTime(),
        },
        {
          id: "2",
          type: "voice",
          content: "Test 2",
          createdAt: today.getTime() + 3600000, // 1 hour later
          updatedAt: today.getTime() + 3600000,
        },
      ];

      const result = calculateStreak(entries);
      expect(result.currentStreak).toBe(1);
      expect(result.totalDays).toBe(1);
    });
  });

  describe("getStreakMessage", () => {
    it("should return appropriate message for zero streak", () => {
      const message = getStreakMessage(0);
      expect(message).toContain("Start");
    });

    it("should return appropriate message for short streak", () => {
      const message = getStreakMessage(3);
      expect(message).toContain("3");
    });

    it("should return appropriate message for long streak", () => {
      const message = getStreakMessage(100);
      expect(message).toContain("legend");
    });
  });

  describe("getStreakEmoji", () => {
    it("should return seedling emoji for short streaks", () => {
      expect(getStreakEmoji(1)).toBe("🌱");
      expect(getStreakEmoji(2)).toBe("🌱");
    });

    it("should return fire emoji for medium streaks", () => {
      expect(getStreakEmoji(20)).toBe("🔥");
      expect(getStreakEmoji(50)).toBe("⭐");
    });

    it("should return crown emoji for long streaks", () => {
      expect(getStreakEmoji(100)).toBe("👑");
    });
  });
});
