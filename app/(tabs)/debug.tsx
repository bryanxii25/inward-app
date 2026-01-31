import { ScrollView, Text, View, Pressable, Alert } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { loadSampleData, clearAllEntries, getEntryCount, SAMPLE_ENTRIES } from "@/lib/dev-utils";
import { useEntries } from "@/lib/entry-context";
import { useState, useEffect } from "react";
import * as Haptics from "expo-haptics";

export default function DebugScreen() {
  const colors = useColors();
  const { entries } = useEntries();
  const [entryCount, setEntryCount] = useState(0);

  useEffect(() => {
    updateCount();
  }, [entries]);

  const updateCount = async () => {
    const count = await getEntryCount();
    setEntryCount(count);
  };

  const handleLoadSampleData = async () => {
    Alert.alert(
      "Load Sample Data",
      `This will add ${SAMPLE_ENTRIES.length} sample entries to your journal. Continue?`,
      [
        { text: "Cancel", onPress: () => {} },
        {
          text: "Load",
          onPress: async () => {
            try {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
              const success = await loadSampleData();
              if (success) {
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                await updateCount();
                Alert.alert("Success", "Sample data loaded successfully!");
              }
            } catch (error) {
              Alert.alert("Error", "Failed to load sample data");
            }
          },
        },
      ]
    );
  };

  const handleClearData = async () => {
    Alert.alert("Clear All Entries", "This will permanently delete all journal entries. Continue?", [
      { text: "Cancel", onPress: () => {} },
      {
        text: "Delete All",
        onPress: async () => {
          try {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            const success = await clearAllEntries();
            if (success) {
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
              await updateCount();
              Alert.alert("Success", "All entries cleared!");
            }
          } catch (error) {
            Alert.alert("Error", "Failed to clear entries");
          }
        },
        style: "destructive",
      },
    ]);
  };

  return (
    <ScreenContainer className="bg-background">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        <View className="flex-1 gap-6 p-6">
          <View className="gap-2">
            <Text className="text-3xl font-bold text-foreground">Debug & Testing</Text>
            <Text className="text-base text-muted">Tools for app development and testing</Text>
          </View>

          {/* Statistics Card */}
          <View className="bg-surface rounded-2xl p-6 border border-border gap-4">
            <Text className="text-lg font-semibold text-foreground">Current Status</Text>
            <View className="gap-2">
              <View className="flex-row justify-between items-center">
                <Text className="text-sm text-muted">Total Entries</Text>
                <Text className="text-2xl font-bold text-primary">{entryCount}</Text>
              </View>
              <View className="flex-row justify-between items-center">
                <Text className="text-sm text-muted">Sample Entries Available</Text>
                <Text className="text-lg font-semibold text-foreground">{SAMPLE_ENTRIES.length}</Text>
              </View>
            </View>
          </View>

          {/* Sample Data Controls */}
          <View className="gap-3">
            <Text className="text-sm font-semibold text-muted uppercase tracking-wider">
              Sample Data
            </Text>

            <Pressable
              onPress={handleLoadSampleData}
              style={({ pressed }) => [
                {
                  backgroundColor: colors.primary,
                  opacity: pressed ? 0.9 : 1,
                  transform: [{ scale: pressed ? 0.97 : 1 }],
                },
              ]}
              className="w-full py-4 rounded-full items-center justify-center"
            >
              <Text className="text-lg font-semibold text-white">Load Sample Data</Text>
            </Pressable>

            <View className="bg-surface rounded-xl p-4 border border-border gap-2">
              <Text className="text-xs text-muted uppercase tracking-wider font-semibold">
                What this does
              </Text>
              <Text className="text-sm text-muted leading-relaxed">
                Adds {SAMPLE_ENTRIES.length} realistic journal entries spanning the past week. Perfect for
                testing the app's features and UI.
              </Text>
            </View>
          </View>

          {/* Clear Data Controls */}
          <View className="gap-3">
            <Text className="text-sm font-semibold text-muted uppercase tracking-wider">
              Danger Zone
            </Text>

            <Pressable
              onPress={handleClearData}
              style={({ pressed }) => [
                {
                  backgroundColor: colors.error,
                  opacity: pressed ? 0.9 : 1,
                  transform: [{ scale: pressed ? 0.97 : 1 }],
                },
              ]}
              className="w-full py-4 rounded-full items-center justify-center"
            >
              <Text className="text-lg font-semibold text-white">Clear All Entries</Text>
            </Pressable>

            <View className="bg-surface rounded-xl p-4 border border-error gap-2">
              <Text className="text-xs text-error uppercase tracking-wider font-semibold">
                Warning
              </Text>
              <Text className="text-sm text-muted leading-relaxed">
                This will permanently delete all journal entries. This action cannot be undone.
              </Text>
            </View>
          </View>

          {/* Entry Details */}
          {entryCount > 0 && (
            <View className="gap-3">
              <Text className="text-sm font-semibold text-muted uppercase tracking-wider">
                Entry Types
              </Text>
              <View className="bg-surface rounded-xl p-4 border border-border gap-2">
                {(() => {
                  const textCount = entries.filter((e) => e.type === "text").length;
                  const voiceCount = entries.filter((e) => e.type === "voice").length;
                  const videoCount = entries.filter((e) => e.type === "video").length;

                  return (
                    <>
                      <View className="flex-row justify-between items-center">
                        <Text className="text-sm text-muted">✏️ Text Entries</Text>
                        <Text className="text-lg font-semibold text-foreground">{textCount}</Text>
                      </View>
                      <View className="flex-row justify-between items-center">
                        <Text className="text-sm text-muted">🎤 Voice Entries</Text>
                        <Text className="text-lg font-semibold text-foreground">{voiceCount}</Text>
                      </View>
                      <View className="flex-row justify-between items-center">
                        <Text className="text-sm text-muted">📹 Video Entries</Text>
                        <Text className="text-lg font-semibold text-foreground">{videoCount}</Text>
                      </View>
                    </>
                  );
                })()}
              </View>
            </View>
          )}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
