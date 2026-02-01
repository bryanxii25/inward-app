import { View, Text } from "react-native";
import { useColors } from "@/hooks/use-colors";
import { StreakInfo, getStreakMessage, getStreakEmoji } from "@/lib/streak-calculator";

interface StreakCardProps {
  streakInfo: StreakInfo;
}

export function StreakCard({ streakInfo }: StreakCardProps) {
  const colors = useColors();

  return (
    <View
      className="rounded-2xl p-6 border"
      style={{
        backgroundColor: colors.surface,
        borderColor: colors.border,
      }}
    >
      {/* Header */}
      <View className="flex-row items-center justify-between mb-4">
        <Text className="text-lg font-semibold text-foreground">Your Streak</Text>
        <Text className="text-3xl">{getStreakEmoji(streakInfo.currentStreak)}</Text>
      </View>

      {/* Current Streak */}
      <View className="gap-2 mb-4">
        <Text className="text-4xl font-bold" style={{ color: colors.primary }}>
          {streakInfo.currentStreak}
        </Text>
        <Text className="text-sm text-muted">
          {streakInfo.currentStreak === 1 ? "day" : "days"} in a row
        </Text>
      </View>

      {/* Motivational Message */}
      <View className="bg-background rounded-lg p-3 mb-4">
        <Text className="text-sm font-medium text-foreground">
          {getStreakMessage(streakInfo.currentStreak)}
        </Text>
      </View>

      {/* Stats */}
      <View className="gap-3 pt-4 border-t" style={{ borderColor: colors.border }}>
        <View className="flex-row justify-between items-center">
          <Text className="text-xs text-muted uppercase tracking-wider">Longest Streak</Text>
          <View className="flex-row items-center gap-2">
            <Text className="text-lg">⭐</Text>
            <Text className="text-sm font-semibold text-foreground">
              {streakInfo.longestStreak} {streakInfo.longestStreak === 1 ? "day" : "days"}
            </Text>
          </View>
        </View>

        <View className="flex-row justify-between items-center">
          <Text className="text-xs text-muted uppercase tracking-wider">Total Entries</Text>
          <View className="flex-row items-center gap-2">
            <Text className="text-lg">📝</Text>
            <Text className="text-sm font-semibold text-foreground">{streakInfo.totalDays}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}
