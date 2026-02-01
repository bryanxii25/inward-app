import { describe, it, expect } from "vitest";
import { extractQuotes, getRandomQuote } from "./quote-extractor";

describe("Quote Extractor", () => {
  describe("extractQuotes", () => {
    it("should extract meaningful quotes from entry content", () => {
      const content =
        "Today I realized that life is about the small moments. I learned that gratitude changes everything. Sometimes we forget to appreciate what we have.";
      const quotes = extractQuotes(content, 3);

      expect(quotes.length).toBeGreaterThan(0);
      expect(quotes.length).toBeLessThanOrEqual(3);
      // Should extract quotes with emotional or reflective words
      const hasEmotionalQuote = quotes.some(
        (q) => q.includes("realized") || q.includes("gratitude") || q.includes("learned")
      );
      expect(hasEmotionalQuote).toBe(true);
    });

    it("should return empty array for short content", () => {
      const content = "Too short";
      const quotes = extractQuotes(content);

      expect(quotes).toEqual([]);
    });

    it("should return empty array for empty content", () => {
      const quotes = extractQuotes("");

      expect(quotes).toEqual([]);
    });

    it("should prioritize emotional words in quotes", () => {
      const content =
        "Today was okay. I discovered something beautiful about myself. The weather was nice. I believe in my dreams.";
      const quotes = extractQuotes(content, 2);

      expect(quotes.length).toBeGreaterThan(0);
      // Should include sentences with emotional words
      const hasEmotional = quotes.some(
        (q) =>
          q.includes("beautiful") ||
          q.includes("dreams") ||
          q.includes("discovered")
      );
      expect(hasEmotional).toBe(true);
    });

    it("should respect maxQuotes parameter", () => {
      const content =
        "I love this moment. I hope for tomorrow. I believe in myself. I dream of success. I inspire others. I create beauty.";
      const quotes = extractQuotes(content, 2);

      expect(quotes.length).toBeLessThanOrEqual(2);
    });
  });

  describe("getRandomQuote", () => {
    it("should return a random quote from array", () => {
      const quotes = [
        "Quote one is beautiful",
        "Quote two is inspiring",
        "Quote three is meaningful",
      ];
      const randomQuote = getRandomQuote(quotes);

      expect(randomQuote).toBeTruthy();
      expect(quotes).toContain(randomQuote);
    });

    it("should return null for empty array", () => {
      const quotes: string[] = [];
      const randomQuote = getRandomQuote(quotes);

      expect(randomQuote).toBeNull();
    });

    it("should return the only quote if array has one element", () => {
      const quotes = ["Only quote"];
      const randomQuote = getRandomQuote(quotes);

      expect(randomQuote).toBe("Only quote");
    });
  });

  describe("Quote scoring", () => {
    it("should score sentences with emotional words higher", () => {
      const emotionalContent =
        "I discovered something beautiful today. The weather was nice.";
      const quotes = extractQuotes(emotionalContent, 2);

      // The emotional sentence should be extracted
      expect(quotes.some((q) => q.includes("beautiful"))).toBe(true);
    });

    it("should prefer first-person sentences", () => {
      const content =
        "I believe in myself and my dreams. One should always try their best. They say success comes to those who wait.";
      const quotes = extractQuotes(content, 3);

      // Should extract quotes with emotional words and first-person perspective
      expect(quotes.length).toBeGreaterThan(0);
      // At least one quote should contain first-person or emotional content
      const hasQualityQuote = quotes.some(
        (q) => q.includes("believe") || q.includes("dreams") || q.startsWith("I")
      );
      expect(hasQualityQuote).toBe(true);
    });

    it("should score well-structured sentences higher", () => {
      const content =
        "Simple sentence. Complex sentence with multiple clauses, and thoughtful structure. Another simple one.";
      const quotes = extractQuotes(content, 1);

      expect(quotes[0]).toContain("Complex");
    });
  });
});
