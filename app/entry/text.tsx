import { ScrollView, Text, View, TextInput, Pressable, Alert } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useEntries, type MoodType } from "@/lib/entry-context";
import { useColors } from "@/hooks/use-colors";
import { useState } from "react";
import * as Haptics from "expo-haptics";
import { MoodSelector } from "@/components/mood-selector";

export default function TextEntryScreen() {
  const router = useRouter();
  const { addEntry } = useEntries();
  const colors = useColors();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [mood, setMood] = useState<MoodType | undefined>();
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!content.trim()) {
      Alert.alert("Empty Entry", "Please write something before saving.");
      return;
    }

    try {
      setSaving(true);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

      await addEntry({
        type: "text",
        title: title.trim() || undefined,
        content: content.trim(),
        mood,
      });

      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      router.back();
    } catch (error) {
      console.error("Failed to save entry:", error);
      Alert.alert("Error", "Failed to save your entry. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleClear = () => {
    Alert.alert("Clear Entry", "Are you sure you want to clear this entry?", [
      { text: "Cancel", onPress: () => {} },
      {
        text: "Clear",
        onPress: () => {
          setTitle("");
          setContent("");
        },
        style: "destructive",
      },
    ]);
  };

  const wordCount = content.trim().split(/\s+/).filter((word) => word.length > 0).length;

  return (
    <ScreenContainer className="bg-background">
      <View className="flex-1 gap-4 p-6">
        <View className="gap-2 mb-2">
          <Text className="text-3xl font-bold text-foreground">Write Your Thoughts</Text>
          <Text className="text-sm text-muted">
            {wordCount} {wordCount === 1 ? "word" : "words"}
          </Text>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
          <View className="gap-4">
            {/* Title Input */}
            <View className="gap-2">
              <Text className="text-sm font-semibold text-muted uppercase tracking-wider">
                Title (Optional)
              </Text>
              <TextInput
                placeholder="Give your entry a title..."
                placeholderTextColor={colors.muted}
                value={title}
                onChangeText={setTitle}
                className="bg-surface rounded-lg p-4 text-foreground border border-border"
                style={{
                  color: colors.foreground,
                  borderColor: colors.border,
                }}
                maxLength={100}
              />
            </View>

            {/* Mood Selector */}
            <MoodSelector selectedMood={mood} onMoodChange={setMood} />

            {/* Content Input */}
            <View className="gap-2 flex-1">
              <Text className="text-sm font-semibold text-muted uppercase tracking-wider">
                Your Reflection
              </Text>
              <TextInput
                placeholder="What's on your mind today?"
                placeholderTextColor={colors.muted}
                value={content}
                onChangeText={setContent}
                multiline
                numberOfLines={12}
                textAlignVertical="top"
                className="bg-surface rounded-lg p-4 text-foreground border border-border flex-1"
                style={{
                  color: colors.foreground,
                  borderColor: colors.border,
                  minHeight: 250,
                }}
              />
            </View>
          </View>
        </ScrollView>

        {/* Action Buttons */}
        <View className="gap-3 mt-4">
          <Pressable
            onPress={handleSave}
            disabled={saving || !content.trim()}
            style={({ pressed }) => [
              {
                backgroundColor: colors.primary,
                opacity: pressed && !saving ? 0.9 : saving ? 0.6 : 1,
                transform: [{ scale: pressed && !saving ? 0.97 : 1 }],
              },
            ]}
            className="w-full py-4 rounded-full items-center justify-center"
          >
            <Text className="text-lg font-semibold text-white">
              {saving ? "Saving..." : "Save Entry"}
            </Text>
          </Pressable>

          <View className="flex-row gap-3">
            <Pressable
              onPress={() => router.back()}
              style={({ pressed }) => [
                {
                  opacity: pressed ? 0.7 : 1,
                  flex: 1,
                },
              ]}
              className="py-3 rounded-full items-center justify-center border border-border bg-surface"
            >
              <Text className="text-base font-semibold text-foreground">Cancel</Text>
            </Pressable>

            <Pressable
              onPress={handleClear}
              style={({ pressed }) => [
                {
                  opacity: pressed ? 0.7 : 1,
                  flex: 1,
                },
              ]}
              className="py-3 rounded-full items-center justify-center border border-error bg-surface"
            >
              <Text className="text-base font-semibold text-error">Clear</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </ScreenContainer>
  );
}
