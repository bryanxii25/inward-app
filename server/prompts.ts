/**
 * AI-powered journaling prompt generation service
 * Uses the built-in LLM to generate personalized, inquisitive daily questions
 */

import { invokeLLM } from "./_core/llm";

export interface JournalPrompt {
  id: string;
  question: string;
  category: string;
  depth: "light" | "medium" | "deep";
  generatedAt: Date;
}

/**
 * Generate a single personalized journaling prompt
 * Prompts are designed to inspire thoughtful reflection and journaling responses
 */
export async function generateJournalPrompt(
  userContext?: {
    previousTopics?: string[];
    moodTrend?: string;
    journalingFrequency?: string;
  }
): Promise<JournalPrompt> {
  const systemPrompt = `You are a thoughtful journaling coach designed to inspire personal reflection and self-discovery. 
Your role is to generate engaging, inquisitive daily questions that encourage users to explore their thoughts, feelings, and experiences.

Guidelines for generating prompts:
- Ask open-ended questions that invite deeper reflection
- Vary between emotional, philosophical, practical, and creative themes
- Make questions personal and relatable
- Avoid yes/no questions - encourage narrative responses
- Balance between light and deep introspection
- Use warm, supportive language
- Each prompt should take 5-15 minutes to journal about

Categories to vary: emotions, relationships, growth, creativity, gratitude, challenges, dreams, values, memories, present moment`;

  const userContextText = userContext
    ? `
User context:
- Previous topics explored: ${userContext.previousTopics?.join(", ") || "none"}
- Mood trend: ${userContext.moodTrend || "unknown"}
- Journaling frequency: ${userContext.journalingFrequency || "regular"}

Generate a prompt that complements their journaling journey and avoids recently explored topics.`
    : "";

  const userPrompt = `Generate a single personalized journaling prompt that inspires reflection and self-discovery.${userContextText}

Return a JSON object with:
{
  "question": "The journaling prompt (a single, engaging question)",
  "category": "The category (emotions, relationships, growth, creativity, gratitude, challenges, dreams, values, memories, or present_moment)",
  "depth": "The depth level (light, medium, or deep)"
}`;

  try {
    const response = await invokeLLM({
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "journal_prompt",
          strict: true,
          schema: {
            type: "object",
            properties: {
              question: {
                type: "string",
                description: "The journaling prompt question",
              },
              category: {
                type: "string",
                description:
                  "The category of the prompt (emotions, relationships, growth, creativity, gratitude, challenges, dreams, values, memories, present_moment)",
              },
              depth: {
                type: "string",
                enum: ["light", "medium", "deep"],
                description: "The depth of introspection",
              },
            },
            required: ["question", "category", "depth"],
            additionalProperties: false,
          },
        },
      },
    });

    const content = response.choices[0]?.message?.content;
    if (!content || typeof content !== "string") {
      throw new Error("No response from LLM");
    }

    const parsed = JSON.parse(content);

    return {
      id: `prompt_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      question: parsed.question,
      category: parsed.category,
      depth: parsed.depth,
      generatedAt: new Date(),
    };
  } catch (error) {
    console.error("Failed to generate journal prompt:", error);
    // Fallback prompt if LLM fails
    return {
      id: `prompt_${Date.now()}_fallback`,
      question:
        "What moment from today stood out to you, and why did it feel significant?",
      category: "present_moment",
      depth: "medium",
      generatedAt: new Date(),
    };
  }
}

/**
 * Generate multiple prompts for the day
 * Typically used for morning and evening check-ins
 */
export async function generateDailyPrompts(count: number = 2): Promise<JournalPrompt[]> {
  const prompts: JournalPrompt[] = [];

  for (let i = 0; i < count; i++) {
    const prompt = await generateJournalPrompt({
      previousTopics: prompts.map((p) => p.category),
    });
    prompts.push(prompt);

    // Small delay between requests to avoid rate limiting
    if (i < count - 1) {
      await new Promise((resolve) => setTimeout(resolve, 500));
    }
  }

  return prompts;
}

/**
 * Get a prompt for a specific time of day
 */
export async function getCheckInPrompt(timeOfDay: "morning" | "evening"): Promise<JournalPrompt> {
  const systemPrompt = `You are a thoughtful journaling coach. Generate a ${timeOfDay} journaling prompt.
  
${timeOfDay === "morning" ? "Morning prompts should help users set intentions, reflect on dreams, or prepare mentally for the day." : "Evening prompts should help users reflect on the day, process emotions, or prepare for rest."}

Make the prompt warm, inviting, and appropriate for the time of day.`;

  const userPrompt = `Generate a ${timeOfDay} journaling prompt that is warm, inviting, and encourages reflection.

Return a JSON object with:
{
  "question": "The journaling prompt",
  "category": "The category",
  "depth": "light, medium, or deep"
}`;

  try {
    const response = await invokeLLM({
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "checkin_prompt",
          strict: true,
          schema: {
            type: "object",
            properties: {
              question: {
                type: "string",
                description: "The journaling prompt question",
              },
              category: {
                type: "string",
                description: "The category of the prompt",
              },
              depth: {
                type: "string",
                enum: ["light", "medium", "deep"],
                description: "The depth of introspection",
              },
            },
            required: ["question", "category", "depth"],
            additionalProperties: false,
          },
        },
      },
    });

    const content = response.choices[0]?.message?.content;
    if (!content || typeof content !== "string") {
      throw new Error("No response from LLM");
    }

    const parsed = JSON.parse(content);

    return {
      id: `prompt_${Date.now()}_${timeOfDay}`,
      question: parsed.question,
      category: parsed.category,
      depth: parsed.depth,
      generatedAt: new Date(),
    };
  } catch (error) {
    console.error(`Failed to generate ${timeOfDay} prompt:`, error);

    // Fallback prompts
    if (timeOfDay === "morning") {
      return {
        id: `prompt_${Date.now()}_fallback`,
        question:
          "What are you hoping to accomplish or experience today? What would make today feel meaningful?",
        category: "dreams",
        depth: "medium",
        generatedAt: new Date(),
      };
    } else {
      return {
        id: `prompt_${Date.now()}_fallback`,
        question:
          "What was the most meaningful moment of your day? How did it make you feel?",
        category: "present_moment",
        depth: "medium",
        generatedAt: new Date(),
      };
    }
  }
}

/**
 * Fallback prompts for when LLM is unavailable
 * Provides a variety of thoughtful questions
 */
export const FALLBACK_PROMPTS: JournalPrompt[] = [
  {
    id: "fallback_1",
    question: "What are three things you're grateful for today, and why do they matter to you?",
    category: "gratitude",
    depth: "medium",
    generatedAt: new Date(),
  },
  {
    id: "fallback_2",
    question: "What challenge did you face today, and what did it teach you about yourself?",
    category: "challenges",
    depth: "deep",
    generatedAt: new Date(),
  },
  {
    id: "fallback_3",
    question: "How did you show up for someone today? How did it feel?",
    category: "relationships",
    depth: "medium",
    generatedAt: new Date(),
  },
  {
    id: "fallback_4",
    question: "What's one small moment from today that brought you joy?",
    category: "present_moment",
    depth: "light",
    generatedAt: new Date(),
  },
  {
    id: "fallback_5",
    question: "What are you working towards right now, and how are you progressing?",
    category: "growth",
    depth: "medium",
    generatedAt: new Date(),
  },
  {
    id: "fallback_6",
    question: "What emotions have you been experiencing lately, and what might be causing them?",
    category: "emotions",
    depth: "deep",
    generatedAt: new Date(),
  },
  {
    id: "fallback_7",
    question: "If you could change one thing about today, what would it be and why?",
    category: "values",
    depth: "medium",
    generatedAt: new Date(),
  },
  {
    id: "fallback_8",
    question: "What's a dream or aspiration you've been thinking about lately?",
    category: "dreams",
    depth: "deep",
    generatedAt: new Date(),
  },
];
