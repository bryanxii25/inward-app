import * as Font from "expo-font";

/**
 * Load custom handwriting fonts for the app
 * These fonts are used for entry content display to create a personal, handwritten feel
 */
export async function loadCustomFonts() {
  try {
    await Font.loadAsync({
      // Caveat - A handwriting style font
      "Caveat-Regular": require("@expo-google-fonts/caveat/Caveat_400Regular.ttf"),
      "Caveat-Bold": require("@expo-google-fonts/caveat/Caveat_700Bold.ttf"),
      // Indie Flower - Another handwriting style font
      "IndieFlower-Regular": require("@expo-google-fonts/indie-flower/IndieFlower_400Regular.ttf"),
      // Playfair Display - Elegant serif for titles
      "PlayfairDisplay-Regular": require("@expo-google-fonts/playfair-display/PlayfairDisplay_400Regular.ttf"),
      "PlayfairDisplay-Bold": require("@expo-google-fonts/playfair-display/PlayfairDisplay_700Bold.ttf"),
    });
  } catch (error) {
    console.error("Error loading fonts:", error);
    // Fonts will fall back to system defaults if loading fails
  }
}

export const FONT_FAMILIES = {
  handwriting: "Caveat-Regular",
  handwritingBold: "Caveat-Bold",
  handwritingAlt: "IndieFlower-Regular",
  serif: "PlayfairDisplay-Regular",
  serifBold: "PlayfairDisplay-Bold",
} as const;
