import { ScrollView, Text, View, Pressable, FlatList, ActivityIndicator } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useEffect, useState } from "react";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import { useEntries } from "@/lib/entry-context";

type SortOption = "newest" | "oldest";
type FilterOption = "all" | "text" | "voice" | "video";

interface TimelineEntry {
  id: string;
  title?: string;
  content?: string;
  type: "text" | "voice" | "video";
  createdAt: string;
  date: string;
  time: string;
  dayOfWeek: string;
}

export default function TimelineScreen() {
  const colors = useColors();
  const router = useRouter();
  const { entries } = useEntries();
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [filterBy, setFilterBy] = useState<FilterOption>("all");
  const [timelineEntries, setTimelineEntries] = useState<TimelineEntry[]>([]);
  const [filteredEntries, setFilteredEntries] = useState<TimelineEntry[]>([]);

  useEffect(() => {
    generateTimeline();
  }, [entries, sortBy, filterBy]);

  const generateTimeline = () => {
    // Convert entries to timeline format
    const timeline: TimelineEntry[] = entries.map((entry) => {
      const createdAtTime = typeof entry.createdAt === 'number' ? entry.createdAt : new Date(entry.createdAt).getTime();
      const date = new Date(createdAtTime);
      return {
        id: entry.id,
        title: entry.title,
        content: entry.content,
        type: entry.type,
        createdAt: date.toISOString(),
        date: date.toLocaleDateString("default", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
        time: date.toLocaleTimeString("default", {
          hour: "2-digit",
          minute: "2-digit",
        }),
        dayOfWeek: date.toLocaleDateString("default", { weekday: "short" }),
      };
    });

    // Sort
    if (sortBy === "newest") {
      timeline.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } else {
      timeline.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
    }

    // Filter
    let filtered = timeline;
    if (filterBy !== "all") {
      filtered = timeline.filter((entry) => entry.type === filterBy);
    }

    setTimelineEntries(timeline);
    setFilteredEntries(filtered);
  };

  const handleViewEntry = (entryId: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.push(`/entry/${entryId}`);
  };

  const handleSortChange = (sort: SortOption) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSortBy(sort);
  };

  const handleFilterChange = (filter: FilterOption) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setFilterBy(filter);
  };

  // Group entries by date
  const groupedEntries: { [key: string]: TimelineEntry[] } = {};
  filteredEntries.forEach((entry) => {
    if (!groupedEntries[entry.date]) {
      groupedEntries[entry.date] = [];
    }
    groupedEntries[entry.date].push(entry);
  });

  const groupedDates = Object.keys(groupedEntries).sort((a, b) => {
    if (sortBy === "newest") {
      return new Date(b).getTime() - new Date(a).getTime();
    } else {
      return new Date(a).getTime() - new Date(b).getTime();
    }
  });

  return (
    <ScreenContainer className="bg-background">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        <View className="flex-1 gap-6 p-6">
          {/* Header */}
          <View className="gap-2">
            <Text className="text-3xl font-bold text-foreground">Timeline</Text>
            <Text className="text-base text-muted">
              All your entries with dates and times
            </Text>
          </View>

          {/* Sort Options */}
          <View className="gap-3">
            <Text className="text-sm font-semibold text-muted uppercase tracking-wider">
              Sort
            </Text>
            <View className="flex-row gap-2">
              {(["newest", "oldest"] as const).map((sort) => (
                <Pressable
                  key={sort}
                  onPress={() => handleSortChange(sort)}
                  style={({ pressed }) => [
                    {
                      backgroundColor: sortBy === sort ? colors.primary : colors.surface,
                      opacity: pressed ? 0.9 : 1,
                      borderColor: sortBy === sort ? colors.primary : colors.border,
                    },
                  ]}
                  className="flex-1 py-2 px-3 rounded-lg border items-center"
                >
                  <Text
                    className="text-xs font-semibold capitalize"
                    style={{
                      color: sortBy === sort ? "white" : colors.foreground,
                    }}
                  >
                    {sort === "newest" ? "🔽 Newest" : "🔼 Oldest"}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          {/* Filter Options */}
          <View className="gap-3">
            <Text className="text-sm font-semibold text-muted uppercase tracking-wider">
              Filter
            </Text>
            <View className="flex-row gap-2">
              {(["all", "text", "voice", "video"] as const).map((filter) => (
                <Pressable
                  key={filter}
                  onPress={() => handleFilterChange(filter)}
                  style={({ pressed }) => [
                    {
                      backgroundColor: filterBy === filter ? colors.primary : colors.surface,
                      opacity: pressed ? 0.9 : 1,
                      borderColor: filterBy === filter ? colors.primary : colors.border,
                    },
                  ]}
                  className="flex-1 py-2 px-2 rounded-lg border items-center"
                >
                  <Text
                    className="text-xs font-semibold capitalize"
                    style={{
                      color: filterBy === filter ? "white" : colors.foreground,
                    }}
                  >
                    {filter === "all"
                      ? "📋 All"
                      : filter === "text"
                        ? "📝 Text"
                        : filter === "voice"
                          ? "🎙️ Voice"
                          : "🎥 Video"}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          {/* Entries Timeline */}
          {filteredEntries.length > 0 ? (
            <View className="gap-4">
              {groupedDates.map((date) => (
                <View key={date} className="gap-3">
                  {/* Date Header */}
                  <View className="flex-row items-center gap-3">
                    <View className="flex-1 h-px bg-border" />
                    <Text className="text-sm font-semibold text-muted">{date}</Text>
                    <View className="flex-1 h-px bg-border" />
                  </View>

                  {/* Entries for this date */}
                  {groupedEntries[date].map((entry, index) => (
                    <Pressable
                      key={entry.id}
                      onPress={() => handleViewEntry(entry.id)}
                      style={({ pressed }) => [
                        {
                          opacity: pressed ? 0.7 : 1,
                        },
                      ]}
                      className="bg-surface rounded-xl p-4 border border-border"
                    >
                      <View className="gap-3">
                        {/* Entry Header */}
                        <View className="flex-row items-center justify-between">
                          <View className="flex-row items-center gap-2">
                            <Text className="text-lg">
                              {entry.type === "text"
                                ? "📝"
                                : entry.type === "voice"
                                  ? "🎙️"
                                  : "🎥"}
                            </Text>
                            <View className="gap-1">
                              <Text className="text-xs font-semibold text-muted uppercase">
                                {entry.type} entry
                              </Text>
                              <Text className="text-xs text-muted">{entry.dayOfWeek}</Text>
                            </View>
                          </View>
                          <View className="items-end gap-1">
                            <Text className="text-sm font-semibold text-foreground">
                              {entry.time}
                            </Text>
                          </View>
                        </View>

                        {/* Entry Title */}
                        {entry.title && (
                          <Text className="text-sm font-semibold text-foreground">
                            {entry.title}
                          </Text>
                        )}

                        {/* Entry Preview */}
                        {entry.content && (
                          <Text
                            className="text-sm text-muted leading-relaxed"
                            numberOfLines={3}
                          >
                            {entry.content}
                          </Text>
                        )}

                        {/* Entry Type Indicator */}
                        <View className="flex-row items-center gap-2 pt-2 border-t border-border">
                          <View
                            className="h-2 w-2 rounded-full"
                            style={{
                              backgroundColor:
                                entry.type === "text"
                                  ? colors.primary
                                  : entry.type === "voice"
                                    ? "#FF9500"
                                    : "#FF3B30",
                            }}
                          />
                          <Text className="text-xs text-muted capitalize">
                            {entry.type === "text"
                              ? "Text Entry"
                              : entry.type === "voice"
                                ? "Voice Entry"
                                : "Video Entry"}
                          </Text>
                        </View>
                      </View>
                    </Pressable>
                  ))}
                </View>
              ))}
            </View>
          ) : (
            <View className="flex-1 items-center justify-center gap-4 py-12">
              <Text className="text-4xl">📭</Text>
              <View className="items-center gap-2">
                <Text className="text-lg font-semibold text-foreground">No entries yet</Text>
                <Text className="text-sm text-muted text-center">
                  {filterBy !== "all"
                    ? `No ${filterBy} entries found. Try changing your filter.`
                    : "Start creating entries to see them here."}
                </Text>
              </View>
            </View>
          )}

          {/* Stats */}
          {filteredEntries.length > 0 && (
            <View className="bg-primary/10 rounded-lg p-4 border border-primary/20 gap-2">
              <Text className="text-sm font-semibold text-primary">📊 Statistics</Text>
              <View className="gap-1">
                <Text className="text-sm text-primary/80">
                  Total entries: {filteredEntries.length}
                </Text>
                <Text className="text-sm text-primary/80">
                  Text: {filteredEntries.filter((e) => e.type === "text").length} • Voice:{" "}
                  {filteredEntries.filter((e) => e.type === "voice").length} • Video:{" "}
                  {filteredEntries.filter((e) => e.type === "video").length}
                </Text>
              </View>
            </View>
          )}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
