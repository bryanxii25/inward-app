import { ScrollView, Text, View, Pressable, Alert } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useEntries } from "@/lib/entry-context";
import { useColors } from "@/hooks/use-colors";
import { formatDate, formatTime } from "@/lib/date-utils";
import * as Haptics from "expo-haptics";
import { extractQuotes, getRandomQuote } from "@/lib/quote-extractor";
import { QuoteCard } from "@/components/quote-card";
import { useState, useMemo } from "react";

const MOOD_EMOJIS: Record<string, string> = {
  happy: "😊",
  calm: "😌",
  thoughtful: "🤔",
  grateful: "🙏",
  inspired: "✨",
  reflective: "💭",
  peaceful: "☮️",
};

export default function EntryDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getEntry, deleteEntry } = useEntries();
  const colors = useColors();
  const [selectedQuote, setSelectedQuote] = useState<string | null>(null);

  const entry = id ? getEntry(id) : null;

  // Extract quotes from entry content
  const quotes = useMemo(() => {
    if (!entry?.content) return [];
    return extractQuotes(entry.content, 3);
  }, [entry?.content]);

  // Get a random quote to display
  const displayQuote = useMemo(() => {
    if (selectedQuote) return selectedQuote;
    return quotes.length > 0 ? getRandomQuote(quotes) : null;
  }, [quotes, selectedQuote]);

  if (!entry) {
    return (
      <ScreenContainer className="bg-background">
        <View className="flex-1 items-center justify-center gap-4">
          <Text className="text-4xl">📝</Text>
          <Text className="text-lg font-semibold text-foreground">Entry not found</Text>
          <Pressable
            onPress={() => router.back()}
            className="mt-4 px-6 py-3 rounded-full bg-primary"
          >
            <Text className="text-white font-semibold">Go Back</Text>
          </Pressable>
        </View>
      </ScreenContainer>
    );
  }

  const handleDelete = () => {
    Alert.alert("Delete Entry", "Are you sure you want to delete this entry? This cannot be undone.", [
      { text: "Cancel", onPress: () => {} },
      {
        text: "Delete",
        onPress: async () => {
          try {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            await deleteEntry(entry.id);
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            router.back();
          } catch (error) {
            console.error("Failed to delete entry:", error);
            Alert.alert("Error", "Failed to delete entry. Please try again.");
          }
        },
        style: "destructive",
      },
    ]);
  };

  const getEntryIcon = (type: string) => {
    switch (type) {
      case "text":
        return "✏️";
      case "voice":
        return "🎤";
      case "video":
        return "📹";
      default:
        return "📝";
    }
  };

  return (
    <ScreenContainer className="bg-background">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        <View className="flex-1 gap-6 p-6">
          {/* Header */}
          <View className="gap-2">
            <View className="flex-row items-center gap-2">
              <Text className="text-3xl">{getEntryIcon(entry.type)}</Text>
              <View className="flex-1">
                <Text className="text-2xl font-bold text-foreground capitalize">
                  {entry.type} Entry
                </Text>
              </View>
            </View>
            <Text className="text-sm text-muted">
              {formatDate(entry.createdAt)} at {formatTime(entry.createdAt)}
            </Text>
          </View>

          {/* Entry Content */}
          <View className="bg-surface rounded-2xl p-6 border border-border gap-4">
            {entry.title && (
              <View className="gap-2">
                <Text className="text-xs text-muted uppercase tracking-wider font-semibold">
                  Title
                </Text>
                <Text className="text-xl font-semibold text-foreground">{entry.title}</Text>
              </View>
            )}

            {entry.content && (
              <View className="gap-2">
                <Text className="text-xs text-muted uppercase tracking-wider font-semibold">
                  Content
                </Text>
                <Text className="text-base text-foreground leading-relaxed">{entry.content}</Text>
              </View>
            )}

            {entry.mediaType === "audio" && (
              <View className="gap-2 items-center py-4">
                <Text className="text-5xl">🎤</Text>
                <Text className="text-sm text-muted">Audio entry recorded</Text>
                <Text className="text-xs text-muted mt-2">
                  Playback not yet implemented in this version
                </Text>
              </View>
            )}

            {entry.mediaType === "video" && (
              <View className="gap-2 items-center py-4">
                <Text className="text-5xl">📹</Text>
                <Text className="text-sm text-muted">Video entry recorded</Text>
                <Text className="text-xs text-muted mt-2">
                  Playback not yet implemented in this version
                </Text>
              </View>
            )}

            {/* Mood */}
            {entry.mood && (
              <View className="flex-row items-center gap-2 py-2">
                <Text className="text-xs text-muted uppercase tracking-wider">Mood</Text>
                <Text className="text-lg">{MOOD_EMOJIS[entry.mood]}</Text>
                <Text className="text-sm font-medium text-foreground capitalize">{entry.mood}</Text>
              </View>
            )}

            {/* Metadata */}
            <View className="pt-4 border-t border-border gap-2">
              <View className="flex-row justify-between items-center">
                <Text className="text-xs text-muted uppercase tracking-wider">Created</Text>
                <Text className="text-sm font-medium text-foreground">
                  {formatDate(entry.createdAt)}
                </Text>
              </View>
              {entry.updatedAt !== entry.createdAt && (
                <View className="flex-row justify-between items-center">
                  <Text className="text-xs text-muted uppercase tracking-wider">Updated</Text>
                  <Text className="text-sm font-medium text-foreground">
                    {formatDate(entry.updatedAt)}
                  </Text>
                </View>
              )}
            </View>
          </View>

          {/* Shareable Quote */}
          {displayQuote && (
            <View className="gap-3">
              <Text className="text-sm font-semibold text-muted uppercase tracking-wider">
                Share a Quote
              </Text>
              <QuoteCard
                quote={displayQuote}
                author={entry.title}
                onShare={() => {
                  // Show next quote if available
                  const nextQuote = quotes.find((q) => q !== displayQuote);
                  if (nextQuote) {
                    setSelectedQuote(nextQuote);
                  }
                }}
              />
            </View>
          )}

          {/* Action Buttons */}
          <View className="gap-3 mt-auto">
            <Pressable
              onPress={() => router.back()}
              style={({ pressed }) => [
                {
                  opacity: pressed ? 0.7 : 1,
                },
              ]}
              className="w-full py-4 rounded-full items-center justify-center border border-border bg-surface"
            >
              <Text className="text-lg font-semibold text-foreground">Back</Text>
            </Pressable>

            <Pressable
              onPress={handleDelete}
              style={({ pressed }) => [
                {
                  backgroundColor: colors.error,
                  opacity: pressed ? 0.9 : 1,
                  transform: [{ scale: pressed ? 0.97 : 1 }],
                },
              ]}
              className="w-full py-4 rounded-full items-center justify-center"
            >
              <Text className="text-lg font-semibold text-white">Delete Entry</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
