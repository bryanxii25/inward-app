import { JournalEntry, MoodType } from "./entry-context";

export interface SearchFilters {
  query: string;
  entryType?: "text" | "voice" | "video";
  mood?: MoodType;
  startDate?: number;
  endDate?: number;
}

export interface SearchResult extends JournalEntry {
  matchHighlight?: string; // Snippet showing where query matched
  relevanceScore: number;
}

/**
 * Search entries by query and optional filters
 */
export function searchEntries(
  entries: JournalEntry[],
  filters: SearchFilters
): SearchResult[] {
  let results = entries;

  // Filter by entry type if specified
  if (filters.entryType) {
    results = results.filter((e) => e.type === filters.entryType);
  }

  // Filter by mood if specified
  if (filters.mood) {
    results = results.filter((e) => e.mood === filters.mood);
  }

  // Filter by date range if specified
  if (filters.startDate) {
    results = results.filter((e) => e.createdAt >= filters.startDate!);
  }
  if (filters.endDate) {
    results = results.filter((e) => e.createdAt <= filters.endDate!);
  }

  // Search by query if provided
  if (filters.query.trim()) {
    const query = filters.query.toLowerCase();
    results = results
      .map((entry) => ({
        ...entry,
        relevanceScore: calculateRelevance(entry, query),
        matchHighlight: extractHighlight(entry, query),
      }))
      .filter((r) => r.relevanceScore > 0)
      .sort((a, b) => b.relevanceScore - a.relevanceScore);
  } else {
    // If no query, sort by date (newest first)
    results = results
      .map((entry) => ({
        ...entry,
        relevanceScore: 0,
      }))
      .sort((a, b) => b.createdAt - a.createdAt);
  }

  return results as SearchResult[];
}

/**
 * Calculate relevance score for a search query
 */
function calculateRelevance(entry: JournalEntry, query: string): number {
  let score = 0;
  const lowerQuery = query.toLowerCase();

  // Check title (highest priority)
  if (entry.title) {
    const titleLower = entry.title.toLowerCase();
    if (titleLower === lowerQuery) {
      score += 100; // Exact match
    } else if (titleLower.includes(lowerQuery)) {
      score += 50; // Contains query
    }
  }

  // Check content (medium priority)
  if (entry.content) {
    const contentLower = entry.content.toLowerCase();
    if (contentLower === lowerQuery) {
      score += 75;
    } else if (contentLower.includes(lowerQuery)) {
      score += 25;
    }
    // Count occurrences
    const matches = (contentLower.match(new RegExp(lowerQuery, "g")) || []).length;
    score += matches * 5;
  }

  return score;
}

/**
 * Extract a highlight snippet showing where query matched
 */
function extractHighlight(entry: JournalEntry, query: string): string {
  const searchText = (entry.title || "") + " " + (entry.content || "");
  const lowerText = searchText.toLowerCase();
  const lowerQuery = query.toLowerCase();

  const index = lowerText.indexOf(lowerQuery);
  if (index === -1) {
    return searchText.substring(0, 100) + "...";
  }

  // Get context around match (50 chars before and after)
  const start = Math.max(0, index - 50);
  const end = Math.min(searchText.length, index + query.length + 50);

  let highlight = searchText.substring(start, end);
  if (start > 0) highlight = "..." + highlight;
  if (end < searchText.length) highlight = highlight + "...";

  return highlight;
}

/**
 * Get search suggestions based on recent searches and common terms
 */
export function getSearchSuggestions(entries: JournalEntry[]): string[] {
  const suggestions = new Set<string>();

  // Extract common words from entries
  entries.forEach((entry) => {
    const text = (entry.title || "") + " " + (entry.content || "");
    const words = text
      .toLowerCase()
      .split(/\s+/)
      .filter((w) => w.length > 4 && !isCommonWord(w));

    words.slice(0, 3).forEach((word) => suggestions.add(word));
  });

  return Array.from(suggestions).slice(0, 10);
}

/**
 * Check if a word is a common stop word
 */
function isCommonWord(word: string): boolean {
  const stopWords = [
    "the",
    "and",
    "that",
    "this",
    "with",
    "from",
    "have",
    "been",
    "were",
    "which",
    "their",
    "about",
    "would",
    "could",
    "should",
  ];
  return stopWords.includes(word);
}
