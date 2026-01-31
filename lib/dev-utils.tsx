import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "inward_entries";

/**
 * Sample entries for testing and demonstration
 */
export const SAMPLE_ENTRIES = [
  {
    id: "1",
    type: "text" as const,
    title: "A Moment of Clarity",
    content:
      "Today I had a breakthrough moment during my morning walk. I realized that I've been overthinking my career decisions. Sometimes the best path forward isn't the most obvious one. I need to trust my instincts more and worry less about what others expect from me. This simple realization has lifted a weight off my shoulders.",
    createdAt: Date.now() - 2 * 24 * 60 * 60 * 1000,
    updatedAt: Date.now() - 2 * 24 * 60 * 60 * 1000,
  },
  {
    id: "2",
    type: "text" as const,
    title: "Grateful for Small Things",
    content:
      "I spent the afternoon with my family today. We didn't do anything special—just had dinner together and talked. But it reminded me how much I appreciate these simple moments. In our busy lives, we often forget to pause and be present with the people we love. Today was a good reminder to slow down.",
    createdAt: Date.now() - 1 * 24 * 60 * 60 * 1000,
    updatedAt: Date.now() - 1 * 24 * 60 * 60 * 1000,
  },
  {
    id: "3",
    type: "voice" as const,
    mediaUri: "sample_audio_1",
    mediaType: "audio" as const,
    createdAt: Date.now() - 3 * 24 * 60 * 60 * 1000,
    updatedAt: Date.now() - 3 * 24 * 60 * 60 * 1000,
  },
  {
    id: "4",
    type: "text" as const,
    title: "Reflecting on Growth",
    content:
      "Looking back at the past year, I can see how much I've grown as a person. I've learned to set boundaries, pursue my passions, and be kinder to myself. It hasn't always been easy, but every challenge has taught me something valuable. I'm excited to see where this journey takes me next.",
    createdAt: Date.now() - 4 * 24 * 60 * 60 * 1000,
    updatedAt: Date.now() - 4 * 24 * 60 * 60 * 1000,
  },
  {
    id: "5",
    type: "video" as const,
    mediaUri: "sample_video_1",
    mediaType: "video" as const,
    createdAt: Date.now() - 5 * 24 * 60 * 60 * 1000,
    updatedAt: Date.now() - 5 * 24 * 60 * 60 * 1000,
  },
  {
    id: "6",
    type: "text" as const,
    title: "Dreams and Aspirations",
    content:
      "I've been thinking about my dreams lately. What do I really want to achieve? Where do I see myself in five years? These questions can be daunting, but I think it's important to ask them. Today I wrote down three goals that excite me. Now comes the hard part—actually working towards them.",
    createdAt: Date.now() - 6 * 24 * 60 * 60 * 1000,
    updatedAt: Date.now() - 6 * 24 * 60 * 60 * 1000,
  },
  {
    id: "7",
    type: "text" as const,
    title: "Learning to Let Go",
    content:
      "Today I had to let go of something I've been holding onto for a long time. It wasn't easy, but I realized that sometimes the best thing we can do for ourselves is to release what no longer serves us. Whether it's a relationship, a belief, or a habit, letting go creates space for new things to enter our lives.",
    createdAt: Date.now() - 7 * 24 * 60 * 60 * 1000,
    updatedAt: Date.now() - 7 * 24 * 60 * 60 * 1000,
  },
];

/**
 * Load sample data into AsyncStorage for testing
 */
export async function loadSampleData() {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_ENTRIES));
    console.log("Sample data loaded successfully!");
    return true;
  } catch (error) {
    console.error("Failed to load sample data:", error);
    return false;
  }
}

/**
 * Clear all entries from AsyncStorage
 */
export async function clearAllEntries() {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
    console.log("All entries cleared!");
    return true;
  } catch (error) {
    console.error("Failed to clear entries:", error);
    return false;
  }
}

/**
 * Get current entry count
 */
export async function getEntryCount() {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    if (!data) return 0;
    return JSON.parse(data).length;
  } catch (error) {
    console.error("Failed to get entry count:", error);
    return 0;
  }
}
