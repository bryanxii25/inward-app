import { describe, it, expect, vi } from "vitest";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { JournalEntry, EntryType } from "./entry-context";
import { formatDate, formatTime, getRelativeTime, isToday, formatDuration } from "./date-utils";

// Mock AsyncStorage
vi.mock("@react-native-async-storage/async-storage", () => ({
  default: {
    getItem: vi.fn(),
    setItem: vi.fn(),
  },
}));

describe("Entry Data Model", () => {
  describe("JournalEntry creation", () => {
    it("should create a text entry with required fields", () => {
      const entry: JournalEntry = {
        id: "1",
        type: "text",
        title: "My Day",
        content: "Today was great!",
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };

      expect(entry.id).toBe("1");
      expect(entry.type).toBe("text");
      expect(entry.title).toBe("My Day");
      expect(entry.content).toBe("Today was great!");
      expect(entry.createdAt).toBeDefined();
      expect(entry.updatedAt).toBeDefined();
    });

    it("should create a voice entry with media URI", () => {
      const entry: JournalEntry = {
        id: "2",
        type: "voice",
        mediaUri: "file:///path/to/audio.m4a",
        mediaType: "audio",
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };

      expect(entry.type).toBe("voice");
      expect(entry.mediaUri).toBeDefined();
      expect(entry.mediaType).toBe("audio");
    });

    it("should create a video entry with media URI", () => {
      const entry: JournalEntry = {
        id: "3",
        type: "video",
        mediaUri: "file:///path/to/video.mp4",
        mediaType: "video",
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };

      expect(entry.type).toBe("video");
      expect(entry.mediaUri).toBeDefined();
      expect(entry.mediaType).toBe("video");
    });

    it("should allow optional title in text entries", () => {
      const entry: JournalEntry = {
        id: "4",
        type: "text",
        content: "Quick thought",
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };

      expect(entry.title).toBeUndefined();
      expect(entry.content).toBe("Quick thought");
    });
  });

  describe("Entry types", () => {
    it("should support all entry types", () => {
      const types: EntryType[] = ["text", "voice", "video"];

      types.forEach((type) => {
        const entry: JournalEntry = {
          id: "test",
          type,
          createdAt: Date.now(),
          updatedAt: Date.now(),
        };
        expect(entry.type).toBe(type);
      });
    });
  });

  describe("Entry timestamps", () => {
    it("should maintain separate created and updated timestamps", () => {
      const now = Date.now();
      const entry: JournalEntry = {
        id: "5",
        type: "text",
        content: "Test",
        createdAt: now,
        updatedAt: now,
      };

      expect(entry.createdAt).toBe(now);
      expect(entry.updatedAt).toBe(now);
    });

    it("should allow updating the updatedAt timestamp", () => {
      const createdAt = Date.now();
      const updatedAt = createdAt + 3600000; // 1 hour later

      const entry: JournalEntry = {
        id: "6",
        type: "text",
        content: "Updated content",
        createdAt,
        updatedAt,
      };

      expect(entry.updatedAt).toBeGreaterThan(entry.createdAt);
    });
  });
});

describe("Date Utilities", () => {
  it("should format dates correctly", () => {
    const timestamp = new Date("2026-01-31T12:00:00Z").getTime();
    const formatted = formatDate(timestamp);

    expect(formatted).toContain("2026");
    expect(formatted).toContain("January");
    expect(formatted).toMatch(/\d+/);
  });

  it("should format time correctly", () => {
    const timestamp = new Date("2026-01-31T14:30:00").getTime();
    const formatted = formatTime(timestamp);

    expect(formatted).toContain("2:30");
  });

  it("should calculate relative time", () => {
    // Just now
    const justNow = Date.now() - 30000; // 30 seconds ago
    expect(getRelativeTime(justNow)).toBe("just now");

    // Minutes ago
    const minutesAgo = Date.now() - 5 * 60000; // 5 minutes ago
    expect(getRelativeTime(minutesAgo)).toContain("minute");

    // Hours ago
    const hoursAgo = Date.now() - 3 * 3600000; // 3 hours ago
    expect(getRelativeTime(hoursAgo)).toContain("hour");

    // Days ago
    const daysAgo = Date.now() - 2 * 24 * 3600000; // 2 days ago
    expect(getRelativeTime(daysAgo)).toContain("day");
  });

  it("should check if timestamp is today", () => {
    const today = Date.now();
    const yesterday = Date.now() - 24 * 3600000;

    expect(isToday(today)).toBe(true);
    expect(isToday(yesterday)).toBe(false);
  });

  it("should format duration correctly", () => {
    expect(formatDuration(0)).toBe("0:00");
    expect(formatDuration(65)).toBe("1:05");
    expect(formatDuration(3661)).toBe("61:01");
  });
});
