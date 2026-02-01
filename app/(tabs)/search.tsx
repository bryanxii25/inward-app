import {
  ScrollView,
  Text,
  View,
  TextInput,
  Pressable,
  FlatList,
  ActivityIndicator,
} from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useEntries } from "@/lib/entry-context";
import { useColors } from "@/hooks/use-colors";
import { useState, useMemo } from "react";
import { useRouter } from "expo-router";
import * as Haptics from "expo-haptics";
import { searchEntries, type SearchFilters } from "@/lib/search-utils";
import { formatDate, formatTime } from "@/lib/date-utils";

const MOOD_EMOJIS: Record<string, string> = {
  happy: "😊",
  calm: "😌",
  thoughtful: "🤔",
  grateful: "🙏",
  inspired: "✨",
  reflective: "💭",
  peaceful: "☮️",
};

export default function SearchScreen() {
  const router = useRouter();
  const { entries } = useEntries();
  const colors = useColors();
  const [query, setQuery] = useState("");
  const [selectedType, setSelectedType] = useState<"text" | "voice" | "video" | null>(null);
  const [selectedMood, setSelectedMood] = useState<string | null>(null);

  // Search results
  const results = useMemo(() => {
    const filters: SearchFilters = {
      query,
      entryType: selectedType || undefined,
      mood: (selectedMood as any) || undefined,
    };
    return searchEntries(entries, filters);
  }, [query, selectedType, selectedMood, entries]);

  const handleSearch = (text: string) => {
    setQuery(text);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handleClear = () => {
    setQuery("");
    setSelectedType(null);
    setSelectedMood(null);
  };

  const handleEntryPress = (id: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push(`/entry/${id}`);
  };

  const renderResult = ({ item }: { item: any }) => (
    <Pressable
      onPress={() => handleEntryPress(item.id)}
      style={({ pressed }) => [
        {
          opacity: pressed ? 0.7 : 1,
        },
      ]}
      className="bg-surface rounded-xl p-4 mb-3 border border-border"
    >
      {/* Header */}
      <View className="flex-row items-start justify-between mb-2">
        <View className="flex-1">
          {item.title && (
            <Text className="text-base font-semibold text-foreground mb-1">{item.title}</Text>
          )}
          <Text className="text-xs text-muted">
            {formatDate(item.createdAt)} at {formatTime(item.createdAt)}
          </Text>
        </View>
        <View className="flex-row items-center gap-1">
          <Text className="text-lg">
            {item.type === "text" ? "✏️" : item.type === "voice" ? "🎤" : "📹"}
          </Text>
          {item.mood && <Text className="text-lg">{MOOD_EMOJIS[item.mood]}</Text>}
        </View>
      </View>

      {/* Highlight */}
      {item.matchHighlight && (
        <Text className="text-sm text-muted leading-relaxed" numberOfLines={2}>
          {item.matchHighlight}
        </Text>
      )}

      {/* Content preview */}
      {!item.matchHighlight && item.content && (
        <Text className="text-sm text-muted leading-relaxed" numberOfLines={2}>
          {item.content}
        </Text>
      )}
    </Pressable>
  );

  return (
    <ScreenContainer className="bg-background">
      <View className="flex-1 gap-4 p-6">
        {/* Header */}
        <View className="gap-2 mb-2">
          <Text className="text-3xl font-bold text-foreground">Search Entries</Text>
          <Text className="text-sm text-muted">Find your reflections by keywords or filters</Text>
        </View>

        {/* Search Input */}
        <View className="gap-2">
          <TextInput
            placeholder="Search your entries..."
            placeholderTextColor={colors.muted}
            value={query}
            onChangeText={handleSearch}
            className="bg-surface rounded-lg p-4 text-foreground border border-border"
            style={{
              color: colors.foreground,
              borderColor: colors.border,
            }}
          />
        </View>

        {/* Filters */}
        <View className="gap-3">
          {/* Entry Type Filter */}
          <View className="gap-2">
            <Text className="text-xs text-muted uppercase tracking-wider font-semibold">
              Entry Type
            </Text>
            <View className="flex-row gap-2">
              {(["text", "voice", "video"] as const).map((type) => (
                <Pressable
                  key={type}
                  onPress={() => {
                    setSelectedType(selectedType === type ? null : type);
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  }}
                  style={({ pressed }) => [
                    {
                      backgroundColor:
                        selectedType === type ? colors.primary : colors.surface,
                      borderColor: selectedType === type ? colors.primary : colors.border,
                      opacity: pressed ? 0.8 : 1,
                    },
                  ]}
                  className="px-3 py-2 rounded-full border flex-1 items-center"
                >
                  <Text
                    className="text-xs font-semibold capitalize"
                    style={{
                      color: selectedType === type ? "white" : colors.foreground,
                    }}
                  >
                    {type}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          {/* Mood Filter */}
          <View className="gap-2">
            <Text className="text-xs text-muted uppercase tracking-wider font-semibold">
              Mood
            </Text>
            <View className="flex-row flex-wrap gap-2">
              {["happy", "calm", "thoughtful", "grateful", "inspired", "reflective", "peaceful"].map(
                (mood) => (
                  <Pressable
                    key={mood}
                    onPress={() => {
                      setSelectedMood(selectedMood === mood ? null : mood);
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    }}
                    style={({ pressed }) => [
                      {
                        backgroundColor:
                          selectedMood === mood ? colors.primary : colors.surface,
                        borderColor: selectedMood === mood ? colors.primary : colors.border,
                        opacity: pressed ? 0.8 : 1,
                      },
                    ]}
                    className="px-3 py-2 rounded-full border items-center flex-row gap-1"
                  >
                    <Text className="text-sm">{MOOD_EMOJIS[mood]}</Text>
                    <Text
                      className="text-xs font-semibold capitalize"
                      style={{
                        color: selectedMood === mood ? "white" : colors.foreground,
                      }}
                    >
                      {mood}
                    </Text>
                  </Pressable>
                )
              )}
            </View>
          </View>
        </View>

        {/* Results */}
        <View className="flex-1 gap-2">
          <View className="flex-row items-center justify-between">
            <Text className="text-sm font-semibold text-muted">
              {results.length} {results.length === 1 ? "result" : "results"}
            </Text>
            {(query || selectedType || selectedMood) && (
              <Pressable
                onPress={handleClear}
                className="px-3 py-1 rounded-full bg-surface border border-border"
              >
                <Text className="text-xs font-semibold text-foreground">Clear</Text>
              </Pressable>
            )}
          </View>

          {results.length === 0 && (query || selectedType || selectedMood) ? (
            <View className="flex-1 items-center justify-center gap-3">
              <Text className="text-4xl">🔍</Text>
              <Text className="text-base font-semibold text-foreground">No entries found</Text>
              <Text className="text-sm text-muted text-center">
                Try adjusting your search or filters
              </Text>
            </View>
          ) : (
            <FlatList
              data={results}
              renderItem={renderResult}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
              contentContainerStyle={{ flexGrow: 1 }}
            />
          )}
        </View>
      </View>
    </ScreenContainer>
  );
}
