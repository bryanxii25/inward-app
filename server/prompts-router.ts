/**
 * tRPC router for journaling prompt endpoints
 * Provides API for generating and retrieving AI-powered prompts
 */

import { z } from "zod";
import { publicProcedure, router } from "./_core/trpc";
import {
  generateJournalPrompt,
  generateDailyPrompts,
  getCheckInPrompt,
  FALLBACK_PROMPTS,
} from "./prompts";

export const promptsRouter = router({
  /**
   * Generate a single random journaling prompt
   * No authentication required - available to all users
   */
  generatePrompt: publicProcedure.query(async () => {
    try {
      return await generateJournalPrompt();
    } catch (error) {
      console.error("Failed to generate prompt:", error);
      // Return a random fallback prompt
      return FALLBACK_PROMPTS[Math.floor(Math.random() * FALLBACK_PROMPTS.length)];
    }
  }),

  /**
   * Generate multiple prompts for the day
   * Typically used for morning and evening check-ins
   */
  generateDailyPrompts: publicProcedure
    .input(
      z.object({
        count: z.number().min(1).max(5).default(2),
      })
    )
    .query(async ({ input }) => {
      try {
        return await generateDailyPrompts(input.count);
      } catch (error) {
        console.error("Failed to generate daily prompts:", error);
        // Return random fallback prompts
        const prompts: typeof FALLBACK_PROMPTS = [];
        for (let i = 0; i < input.count; i++) {
          prompts.push(
            FALLBACK_PROMPTS[Math.floor(Math.random() * FALLBACK_PROMPTS.length)]
          );
        }
        return prompts;
      }
    }),

  /**
   * Get a prompt for a specific time of day
   * Morning prompts help set intentions
   * Evening prompts encourage reflection on the day
   */
  getCheckInPrompt: publicProcedure
    .input(
      z.object({
        timeOfDay: z.enum(["morning", "evening"]),
      })
    )
    .query(async ({ input }) => {
      try {
        return await getCheckInPrompt(input.timeOfDay);
      } catch (error) {
        console.error(`Failed to generate ${input.timeOfDay} prompt:`, error);
        // Return appropriate fallback
        if (input.timeOfDay === "morning") {
          return FALLBACK_PROMPTS[4]; // Dreams/aspirations prompt
        } else {
          return FALLBACK_PROMPTS[1]; // Challenges/learning prompt
        }
      }
    }),

  /**
   * Get all available fallback prompts
   * Useful for offline mode or when LLM is unavailable
   */
  getFallbackPrompts: publicProcedure.query(() => {
    return FALLBACK_PROMPTS;
  }),

  /**
   * Get a random prompt from fallback collection
   * Lightweight endpoint for quick prompt retrieval
   */
  getRandomFallbackPrompt: publicProcedure.query(() => {
    return FALLBACK_PROMPTS[Math.floor(Math.random() * FALLBACK_PROMPTS.length)];
  }),

  /**
   * Get prompts by category
   * Allows users to explore specific types of reflection
   */
  getPromptsByCategory: publicProcedure
    .input(
      z.object({
        category: z.enum([
          "emotions",
          "relationships",
          "growth",
          "creativity",
          "gratitude",
          "challenges",
          "dreams",
          "values",
          "memories",
          "present_moment",
        ]),
      })
    )
    .query(({ input }) => {
      return FALLBACK_PROMPTS.filter((p) => p.category === input.category);
    }),

  /**
   * Get prompts by depth level
   * Allows users to choose light, medium, or deep reflection
   */
  getPromptsByDepth: publicProcedure
    .input(
      z.object({
        depth: z.enum(["light", "medium", "deep"]),
      })
    )
    .query(({ input }) => {
      return FALLBACK_PROMPTS.filter((p) => p.depth === input.depth);
    }),
});

export type PromptsRouter = typeof promptsRouter;
