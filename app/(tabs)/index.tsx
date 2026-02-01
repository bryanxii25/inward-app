import { ScrollView, Text, View, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useEntries } from "@/lib/entry-context";
import { formatDate, isToday } from "@/lib/date-utils";
import { useColors } from "@/hooks/use-colors";
import * as Haptics from "expo-haptics";
import { Link } from "expo-router";
import { StreakCard } from "@/components/streak-card";
import { calculateStreak } from "@/lib/streak-calculator";

export default function HomeScreen() {
  const router = useRouter();
  const { entries, getTodayEntry, getEntriesForWeek } = useEntries();
  const colors = useColors();

  const todayEntry = getTodayEntry();
  const weekEntries = getEntriesForWeek();
  const streakInfo = calculateStreak(entries);
  const today = new Date();

  const handleNewEntry = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push("/entry/new");
  };

  const handleViewEntries = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push("/(tabs)/entries");
  };

  return (
    <ScreenContainer className="bg-background">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        <View className="flex-1 gap-8 p-6">
          {/* Header Section */}
          <View className="gap-2">
            <Text className="text-4xl font-bold text-foreground">Today's Reflection</Text>
            <Text className="text-base text-muted">{formatDate(today.getTime())}</Text>
          </View>

          {/* Entry Status Card */}
          <View className="w-full bg-surface rounded-2xl p-6 border border-border">
            {todayEntry ? (
              <View className="gap-3">
                <View className="flex-row items-center gap-2">
                  <View
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: colors.success }}
                  />
                  <Text className="text-lg font-semibold text-foreground">Entry Complete</Text>
                </View>
                <Text className="text-sm text-muted">
                  You've reflected today. Great job staying consistent!
                </Text>
                <View className="mt-2 p-3 bg-background rounded-lg border border-border">
                  <Text className="text-xs text-muted uppercase tracking-wider">Type</Text>
                  <Text className="text-sm font-medium text-foreground capitalize mt-1">
                    {todayEntry.type} Entry
                  </Text>
                  {todayEntry.title && (
                    <>
                      <Text className="text-xs text-muted uppercase tracking-wider mt-2">Title</Text>
                      <Text className="text-sm font-medium text-foreground mt-1" numberOfLines={2}>
                        {todayEntry.title}
                      </Text>
                    </>
                  )}
                </View>
              </View>
            ) : (
              <View className="gap-3">
                <View className="flex-row items-center gap-2">
                  <View
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: colors.muted }}
                  />
                  <Text className="text-lg font-semibold text-foreground">No Entry Yet</Text>
                </View>
                <Text className="text-sm text-muted">
                  Start your daily reflection by creating a new entry.
                </Text>
              </View>
            )}
          </View>

          {/* Streak Card */}
          <StreakCard streakInfo={streakInfo} />

          {/* Weekly Stats */}
          <View className="w-full bg-surface rounded-2xl p-6 border border-border">
            <Text className="text-lg font-semibold text-foreground mb-3">This Week</Text>
            <View className="flex-row items-center gap-2">
              <Text className="text-3xl font-bold text-primary">{weekEntries.length}</Text>
              <Text className="text-sm text-muted">
                {weekEntries.length === 1 ? "entry" : "entries"} this week
              </Text>
            </View>
            <Text className="text-xs text-muted mt-2">
              Keep building your reflection habit!
            </Text>
          </View>

          {/* Action Buttons */}
          <View className="gap-3">
            <Pressable
              onPress={handleNewEntry}
              style={({ pressed }) => [
                {
                  backgroundColor: colors.primary,
                  opacity: pressed ? 0.9 : 1,
                  transform: [{ scale: pressed ? 0.97 : 1 }],
                },
              ]}
              className="w-full py-4 rounded-full items-center justify-center"
            >
              <Text className="text-lg font-semibold text-white">Start New Entry</Text>
            </Pressable>

            <Pressable
              onPress={handleViewEntries}
              style={({ pressed }) => [
                {
                  opacity: pressed ? 0.7 : 1,
                },
              ]}
              className="w-full py-4 rounded-full items-center justify-center border border-border bg-surface"
            >
              <Text className="text-lg font-semibold text-foreground">View Past Entries</Text>
            </Pressable>
          </View>

          {/* Entry Type Quick Cards */}
          <View className="gap-2">
            <Text className="text-sm font-semibold text-muted uppercase tracking-wider">
              Quick Start
            </Text>
            <View className="flex-row gap-3">
              <Link href="/entry/text" asChild>
                <Pressable
                  style={({ pressed }) => [
                    {
                      opacity: pressed ? 0.7 : 1,
                      flex: 1,
                    },
                  ]}
                  className="bg-surface rounded-xl p-4 items-center gap-2 border border-border"
                >
                  <Text className="text-2xl">✏️</Text>
                  <Text className="text-xs font-semibold text-foreground text-center">Text</Text>
                </Pressable>
              </Link>

              <Link href="/entry/voice" asChild>
                <Pressable
                  style={({ pressed }) => [
                    {
                      opacity: pressed ? 0.7 : 1,
                      flex: 1,
                    },
                  ]}
                  className="bg-surface rounded-xl p-4 items-center gap-2 border border-border"
                >
                  <Text className="text-2xl">🎤</Text>
                  <Text className="text-xs font-semibold text-foreground text-center">Voice</Text>
                </Pressable>
              </Link>

              <Link href="/entry/video" asChild>
                <Pressable
                  style={({ pressed }) => [
                    {
                      opacity: pressed ? 0.7 : 1,
                      flex: 1,
                    },
                  ]}
                  className="bg-surface rounded-xl p-4 items-center gap-2 border border-border"
                >
                  <Text className="text-2xl">📹</Text>
                  <Text className="text-xs font-semibold text-foreground text-center">Video</Text>
                </Pressable>
              </Link>
            </View>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
