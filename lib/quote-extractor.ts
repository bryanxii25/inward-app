/**
 * Extract meaningful quotes from journal entry content
 * Looks for sentences that are particularly insightful or well-formed
 */

export function extractQuotes(content: string, maxQuotes: number = 3): string[] {
  if (!content || content.length < 20) {
    return [];
  }

  // Split content into sentences
  const sentences = content
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 20 && s.length < 200); // Filter out very short or very long sentences

  if (sentences.length === 0) {
    return [];
  }

  // Score sentences based on characteristics that make good quotes
  const scoredSentences = sentences.map((sentence) => ({
    text: sentence,
    score: scoreQuote(sentence),
  }));

  // Sort by score and return top quotes
  return scoredSentences
    .sort((a, b) => b.score - a.score)
    .slice(0, maxQuotes)
    .map((s) => s.text);
}

/**
 * Score a sentence for quote-worthiness
 * Higher scores indicate better quotes
 */
function scoreQuote(sentence: string): number {
  let score = 0;

  // Bonus for sentences with emotional words
  const emotionalWords = [
    "love",
    "hope",
    "dream",
    "believe",
    "grateful",
    "grateful",
    "inspire",
    "beautiful",
    "strength",
    "courage",
    "peace",
    "joy",
    "wonder",
    "discover",
    "grow",
    "learn",
    "transform",
    "authentic",
    "true",
    "real",
  ];

  emotionalWords.forEach((word) => {
    if (sentence.toLowerCase().includes(word)) {
      score += 2;
    }
  });

  // Bonus for sentences with first person (more personal)
  if (/^(I|We|My|Our)/.test(sentence)) {
    score += 1;
  }

  // Bonus for sentences with reflective phrases
  const reflectiveWords = [
    "realized",
    "understand",
    "learned",
    "discovered",
    "found",
    "believe",
    "think",
    "feel",
  ];

  reflectiveWords.forEach((word) => {
    if (sentence.toLowerCase().includes(word)) {
      score += 1.5;
    }
  });

  // Penalty for sentences that are too simple or common
  if (sentence.split(" ").length < 5) {
    score -= 1;
  }

  // Bonus for well-structured sentences
  if (sentence.includes(",") || sentence.includes(";")) {
    score += 0.5;
  }

  return Math.max(0, score);
}

/**
 * Get a random quote from extracted quotes
 */
export function getRandomQuote(quotes: string[]): string | null {
  if (quotes.length === 0) {
    return null;
  }
  return quotes[Math.floor(Math.random() * quotes.length)];
}
