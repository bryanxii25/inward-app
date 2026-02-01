import { describe, it, expect } from "vitest";
import { searchEntries, getSearchSuggestions } from "./search-utils";
import { JournalEntry } from "./entry-context";

describe("Search Utils", () => {
  const sampleEntries: JournalEntry[] = [
    {
      id: "1",
      type: "text",
      title: "My First Day",
      content: "Today I discovered something beautiful about myself.",
      mood: "inspired",
      createdAt: Date.now() - 86400000,
      updatedAt: Date.now() - 86400000,
    },
    {
      id: "2",
      type: "text",
      title: "Grateful Moments",
      content: "I am grateful for my family and friends.",
      mood: "grateful",
      createdAt: Date.now() - 172800000,
      updatedAt: Date.now() - 172800000,
    },
    {
      id: "3",
      type: "voice",
      title: "Voice Reflection",
      content: "Recorded a voice entry about my day.",
      mood: "calm",
      createdAt: Date.now() - 259200000,
      updatedAt: Date.now() - 259200000,
    },
  ];

  describe("searchEntries", () => {
    it("should search by query text", () => {
      const results = searchEntries(sampleEntries, { query: "beautiful" });
      expect(results.length).toBeGreaterThan(0);
      expect(results[0].id).toBe("1");
    });

    it("should search by title", () => {
      const results = searchEntries(sampleEntries, { query: "Grateful" });
      expect(results.length).toBeGreaterThan(0);
      expect(results[0].title).toContain("Grateful");
    });

    it("should filter by entry type", () => {
      const results = searchEntries(sampleEntries, { query: "", entryType: "voice" });
      expect(results.length).toBe(1);
      expect(results[0].type).toBe("voice");
    });

    it("should filter by mood", () => {
      const results = searchEntries(sampleEntries, { query: "", mood: "grateful" });
      expect(results.length).toBe(1);
      expect(results[0].mood).toBe("grateful");
    });

    it("should combine multiple filters", () => {
      const results = searchEntries(sampleEntries, {
        query: "",
        entryType: "text",
        mood: "inspired",
      });
      expect(results.length).toBe(1);
      expect(results[0].id).toBe("1");
    });

    it("should return empty array for no matches", () => {
      const results = searchEntries(sampleEntries, { query: "nonexistent" });
      expect(results.length).toBe(0);
    });

    it("should sort results by relevance", () => {
      const results = searchEntries(sampleEntries, { query: "discovered" });
      expect(results.length).toBeGreaterThan(0);
      // First result should be the one with "discovered" in content
      expect(results[0].content).toContain("discovered");
    });

    it("should provide match highlight", () => {
      const results = searchEntries(sampleEntries, { query: "beautiful" });
      expect(results[0].matchHighlight).toBeTruthy();
      expect(results[0].matchHighlight).toContain("beautiful");
    });

    it("should sort by date when no query", () => {
      const results = searchEntries(sampleEntries, { query: "" });
      // Should be sorted by date (newest first)
      expect(results[0].createdAt).toBeGreaterThanOrEqual(results[1].createdAt);
    });
  });

  describe("getSearchSuggestions", () => {
    it("should extract common words from entries", () => {
      const suggestions = getSearchSuggestions(sampleEntries);
      expect(suggestions.length).toBeGreaterThan(0);
      expect(suggestions.length).toBeLessThanOrEqual(10);
    });

    it("should not include common stop words", () => {
      const suggestions = getSearchSuggestions(sampleEntries);
      const hasStopWords = suggestions.some(
        (s) => ["the", "and", "that", "this"].includes(s)
      );
      expect(hasStopWords).toBe(false);
    });

    it("should return empty array for empty entries", () => {
      const suggestions = getSearchSuggestions([]);
      expect(suggestions.length).toBe(0);
    });
  });
});
