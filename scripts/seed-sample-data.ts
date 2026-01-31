/**
 * Script to seed sample journal entries into AsyncStorage
 * Run this to populate the app with test data for demonstration
 */

import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "inward_entries";

const sampleEntries = [
  {
    id: "1",
    type: "text",
    title: "A Moment of Clarity",
    content:
      "Today I had a breakthrough moment during my morning walk. I realized that I've been overthinking my career decisions. Sometimes the best path forward isn't the most obvious one. I need to trust my instincts more and worry less about what others expect from me. This simple realization has lifted a weight off my shoulders.",
    createdAt: Date.now() - 2 * 24 * 60 * 60 * 1000, // 2 days ago
    updatedAt: Date.now() - 2 * 24 * 60 * 60 * 1000,
  },
  {
    id: "2",
    type: "text",
    title: "Grateful for Small Things",
    content:
      "I spent the afternoon with my family today. We didn't do anything special—just had dinner together and talked. But it reminded me how much I appreciate these simple moments. In our busy lives, we often forget to pause and be present with the people we love. Today was a good reminder to slow down.",
    createdAt: Date.now() - 1 * 24 * 60 * 60 * 1000, // 1 day ago
    updatedAt: Date.now() - 1 * 24 * 60 * 60 * 1000,
  },
  {
    id: "3",
    type: "voice",
    mediaUri: "sample_audio_1",
    mediaType: "audio",
    createdAt: Date.now() - 3 * 24 * 60 * 60 * 1000, // 3 days ago
    updatedAt: Date.now() - 3 * 24 * 60 * 60 * 1000,
  },
  {
    id: "4",
    type: "text",
    title: "Reflecting on Growth",
    content:
      "Looking back at the past year, I can see how much I've grown as a person. I've learned to set boundaries, pursue my passions, and be kinder to myself. It hasn't always been easy, but every challenge has taught me something valuable. I'm excited to see where this journey takes me next.",
    createdAt: Date.now() - 4 * 24 * 60 * 60 * 1000, // 4 days ago
    updatedAt: Date.now() - 4 * 24 * 60 * 60 * 1000,
  },
  {
    id: "5",
    type: "video",
    mediaUri: "sample_video_1",
    mediaType: "video",
    createdAt: Date.now() - 5 * 24 * 60 * 60 * 1000, // 5 days ago
    updatedAt: Date.now() - 5 * 24 * 60 * 60 * 1000,
  },
  {
    id: "6",
    type: "text",
    title: "Dreams and Aspirations",
    content:
      "I've been thinking about my dreams lately. What do I really want to achieve? Where do I see myself in five years? These questions can be daunting, but I think it's important to ask them. Today I wrote down three goals that excite me. Now comes the hard part—actually working towards them.",
    createdAt: Date.now() - 6 * 24 * 60 * 60 * 1000, // 6 days ago
    updatedAt: Date.now() - 6 * 24 * 60 * 60 * 1000,
  },
  {
    id: "7",
    type: "text",
    title: "Learning to Let Go",
    content:
      "Today I had to let go of something I've been holding onto for a long time. It wasn't easy, but I realized that sometimes the best thing we can do for ourselves is to release what no longer serves us. Whether it's a relationship, a belief, or a habit, letting go creates space for new things to enter our lives.",
    createdAt: Date.now() - 7 * 24 * 60 * 60 * 1000, // 7 days ago
    updatedAt: Date.now() - 7 * 24 * 60 * 60 * 1000,
  },
];

export async function seedSampleData() {
  try {
    // Check if data already exists
    const existing = await AsyncStorage.getItem(STORAGE_KEY);
    if (existing) {
      console.log("Sample data already exists. Skipping seed.");
      return;
    }

    // Save sample entries
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(sampleEntries));
    console.log("Sample data seeded successfully!");
    console.log(`Created ${sampleEntries.length} sample entries`);
  } catch (error) {
    console.error("Failed to seed sample data:", error);
  }
}

// Export for testing
export { sampleEntries };
