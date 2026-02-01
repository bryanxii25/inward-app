import { ScrollView, Text, View, Pressable, ActivityIndicator } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { usePrompts } from "@/hooks/use-prompts";
import { useEffect, useState } from "react";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";

export default function PromptsScreen() {
  const colors = useColors();
  const router = useRouter();
  const { currentPrompt, loading, error, fallbackPrompts, fetchPrompt, getCheckInPrompt } =
    usePrompts();
  const [selectedDepth, setSelectedDepth] = useState<"light" | "medium" | "deep" | null>(null);
  const [timeOfDay, setTimeOfDay] = useState<"morning" | "evening">("morning");

  useEffect(() => {
    // Load initial prompt
    if (!currentPrompt && fallbackPrompts.length > 0) {
      const prompt = getCheckInPrompt(timeOfDay);
      if (prompt) {
        // Simulate setting current prompt (since we can't directly set it in the hook)
        fetchPrompt();
      }
    }
  }, []);

  const handleFetchNewPrompt = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    await fetchPrompt();
  };

  const handleTimeOfDayChange = (time: "morning" | "evening") => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setTimeOfDay(time);
    // Get prompt for selected time
    const prompt = getCheckInPrompt(time);
    if (prompt) {
      // In a real implementation, we'd update currentPrompt here
    }
  };

  const handleStartJournaling = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    if (currentPrompt) {
      // Navigate to text entry with the prompt as context
      router.push({
        pathname: "/entry/text",
        params: { promptId: currentPrompt.id, promptQuestion: currentPrompt.question },
      });
    }
  };

  const handleDepthFilter = (depth: "light" | "medium" | "deep") => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedDepth(selectedDepth === depth ? null : depth);
  };

  const displayPrompt = currentPrompt || (fallbackPrompts.length > 0 ? fallbackPrompts[0] : null);
  const filteredPrompts = selectedDepth
    ? fallbackPrompts.filter((p) => p.depth === selectedDepth)
    : fallbackPrompts;

  return (
    <ScreenContainer className="bg-background">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        <View className="flex-1 gap-6 p-6">
          {/* Header */}
          <View className="gap-2">
            <Text className="text-3xl font-bold text-foreground">Daily Prompts</Text>
            <Text className="text-base text-muted">
              Inspiring questions to deepen your reflection
            </Text>
          </View>

          {/* Time of Day Selection */}
          <View className="gap-3">
            <Text className="text-sm font-semibold text-muted uppercase tracking-wider">
              When are you journaling?
            </Text>
            <View className="flex-row gap-2">
              <Pressable
                onPress={() => handleTimeOfDayChange("morning")}
                style={({ pressed }) => [
                  {
                    backgroundColor: timeOfDay === "morning" ? colors.primary : colors.surface,
                    opacity: pressed ? 0.9 : 1,
                    borderColor: timeOfDay === "morning" ? colors.primary : colors.border,
                  },
                ]}
                className="flex-1 py-3 px-4 rounded-lg border items-center"
              >
                <Text
                  className="font-semibold"
                  style={{
                    color: timeOfDay === "morning" ? "white" : colors.foreground,
                  }}
                >
                  🌅 Morning
                </Text>
              </Pressable>

              <Pressable
                onPress={() => handleTimeOfDayChange("evening")}
                style={({ pressed }) => [
                  {
                    backgroundColor: timeOfDay === "evening" ? colors.primary : colors.surface,
                    opacity: pressed ? 0.9 : 1,
                    borderColor: timeOfDay === "evening" ? colors.primary : colors.border,
                  },
                ]}
                className="flex-1 py-3 px-4 rounded-lg border items-center"
              >
                <Text
                  className="font-semibold"
                  style={{
                    color: timeOfDay === "evening" ? "white" : colors.foreground,
                  }}
                >
                  🌙 Evening
                </Text>
              </Pressable>
            </View>
          </View>

          {/* Current Prompt Display */}
          {displayPrompt && (
            <View className="bg-surface rounded-2xl p-6 border border-border gap-4">
              <View className="gap-2">
                <View className="flex-row items-center justify-between">
                  <Text className="text-xs font-semibold text-muted uppercase tracking-wider">
                    {displayPrompt.category.replace("_", " ")}
                  </Text>
                  <Text className="text-xs font-semibold text-primary uppercase">
                    {displayPrompt.depth}
                  </Text>
                </View>
                <Text className="text-xl font-semibold text-foreground leading-relaxed">
                  {displayPrompt.question}
                </Text>
              </View>

              <View className="flex-row gap-2">
                <Pressable
                  onPress={handleFetchNewPrompt}
                  disabled={loading}
                  style={({ pressed }) => [
                    {
                      opacity: pressed ? 0.8 : 1,
                      transform: [{ scale: pressed ? 0.98 : 1 }],
                    },
                  ]}
                  className="flex-1 py-3 px-4 rounded-lg border border-border items-center justify-center flex-row gap-2"
                >
                  {loading ? (
                    <ActivityIndicator color={colors.primary} size="small" />
                  ) : (
                    <>
                      <Text className="text-sm font-semibold text-primary">✨</Text>
                      <Text className="text-sm font-semibold text-primary">New Prompt</Text>
                    </>
                  )}
                </Pressable>

                <Pressable
                  onPress={handleStartJournaling}
                  style={({ pressed }) => [
                    {
                      backgroundColor: colors.primary,
                      opacity: pressed ? 0.9 : 1,
                      transform: [{ scale: pressed ? 0.97 : 1 }],
                    },
                  ]}
                  className="flex-1 py-3 px-4 rounded-lg items-center justify-center"
                >
                  <Text className="text-sm font-semibold text-white">Start Journaling</Text>
                </Pressable>
              </View>
            </View>
          )}

          {/* Depth Filter */}
          <View className="gap-3">
            <Text className="text-sm font-semibold text-muted uppercase tracking-wider">
              Filter by Depth
            </Text>
            <View className="flex-row gap-2">
              {(["light", "medium", "deep"] as const).map((depth) => (
                <Pressable
                  key={depth}
                  onPress={() => handleDepthFilter(depth)}
                  style={({ pressed }) => [
                    {
                      backgroundColor:
                        selectedDepth === depth ? colors.primary : colors.surface,
                      opacity: pressed ? 0.9 : 1,
                      borderColor: selectedDepth === depth ? colors.primary : colors.border,
                    },
                  ]}
                  className="flex-1 py-2 px-3 rounded-lg border items-center"
                >
                  <Text
                    className="text-xs font-semibold capitalize"
                    style={{
                      color: selectedDepth === depth ? "white" : colors.foreground,
                    }}
                  >
                    {depth}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          {/* Prompts List */}
          <View className="gap-3">
            <Text className="text-sm font-semibold text-muted uppercase tracking-wider">
              Explore More ({filteredPrompts.length})
            </Text>
            <View className="gap-2">
              {filteredPrompts.slice(0, 5).map((prompt) => (
                <Pressable
                  key={prompt.id}
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    // In a real implementation, set this as current prompt
                  }}
                  style={({ pressed }) => [
                    {
                      opacity: pressed ? 0.7 : 1,
                    },
                  ]}
                  className="bg-surface rounded-xl p-4 border border-border"
                >
                  <View className="gap-2">
                    <View className="flex-row items-center justify-between">
                      <Text className="text-xs font-semibold text-muted uppercase">
                        {prompt.category.replace("_", " ")}
                      </Text>
                      <Text className="text-xs font-semibold text-primary">{prompt.depth}</Text>
                    </View>
                    <Text className="text-sm text-foreground leading-relaxed">
                      {prompt.question}
                    </Text>
                  </View>
                </Pressable>
              ))}
            </View>
          </View>

          {error && (
            <View className="bg-error/10 rounded-lg p-4 border border-error">
              <Text className="text-sm text-error">{error}</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
