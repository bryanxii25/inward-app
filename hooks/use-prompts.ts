import { useState } from "react";
import { trpc } from "@/lib/trpc";

export interface JournalPrompt {
  id: string;
  question: string;
  category: string;
  depth: "light" | "medium" | "deep";
  generatedAt: Date;
}

/**
 * Hook to fetch and manage journaling prompts
 * Provides access to AI-generated or fallback prompts
 */
export function usePrompts() {
  const [currentPrompt, setCurrentPrompt] = useState<JournalPrompt | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Query for getting a single prompt
  const { data: singlePrompt, refetch: refetchSingle } =
    trpc.prompts.generatePrompt.useQuery(undefined, { enabled: false });

  // Query for getting fallback prompts
  const { data: fallbackPrompts = [] } =
    trpc.prompts.getFallbackPrompts.useQuery();

  /**
   * Fetch a new prompt
   */
  const fetchPrompt = async () => {
    setLoading(true);
    setError(null);

    try {
      const result = await refetchSingle();
      if (result.data) {
        setCurrentPrompt(result.data);
      }
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Failed to fetch prompt";
      setError(errorMsg);
      // Use fallback prompt
      if (fallbackPrompts.length > 0) {
        const fallback =
          fallbackPrompts[Math.floor(Math.random() * fallbackPrompts.length)];
        setCurrentPrompt(fallback);
      }
    } finally {
      setLoading(false);
    }
  };

  /**
   * Get a random fallback prompt
   */
  const getRandomFallbackPrompt = () => {
    if (fallbackPrompts.length > 0) {
      const fallback =
        fallbackPrompts[Math.floor(Math.random() * fallbackPrompts.length)];
      setCurrentPrompt(fallback);
      return fallback;
    }
    return null;
  };

  /**
   * Get prompts by category using the fallback list
   */
  const getPromptsByCategory = (category: string): JournalPrompt[] => {
    return fallbackPrompts.filter((p) => p.category === category);
  };

  /**
   * Get prompts by depth using the fallback list
   */
  const getPromptsByDepth = (
    depth: "light" | "medium" | "deep"
  ): JournalPrompt[] => {
    return fallbackPrompts.filter((p) => p.depth === depth);
  };

  /**
   * Get a prompt for a specific time of day
   */
  const getCheckInPrompt = (timeOfDay: "morning" | "evening"): JournalPrompt | null => {
    if (fallbackPrompts.length === 0) return null;

    // For morning, prefer dreams/growth prompts
    // For evening, prefer reflection/challenge prompts
    if (timeOfDay === "morning") {
      const morningPrompts = fallbackPrompts.filter(
        (p) => p.category === "dreams" || p.category === "growth"
      );
      if (morningPrompts.length > 0) {
        return morningPrompts[Math.floor(Math.random() * morningPrompts.length)];
      }
    } else {
      const eveningPrompts = fallbackPrompts.filter(
        (p) =>
          p.category === "challenges" ||
          p.category === "emotions" ||
          p.category === "present_moment"
      );
      if (eveningPrompts.length > 0) {
        return eveningPrompts[Math.floor(Math.random() * eveningPrompts.length)];
      }
    }

    // Fallback to any random prompt
    return fallbackPrompts[Math.floor(Math.random() * fallbackPrompts.length)];
  };

  return {
    currentPrompt,
    loading,
    error,
    fallbackPrompts,
    fetchPrompt,
    getRandomFallbackPrompt,
    getPromptsByCategory,
    getPromptsByDepth,
    getCheckInPrompt,
  };
}
