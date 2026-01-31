import { FlatList, Text, View, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useEntries } from "@/lib/entry-context";
import { formatDate, getRelativeTime } from "@/lib/date-utils";
import { useColors } from "@/hooks/use-colors";
import * as Haptics from "expo-haptics";

export default function EntriesScreen() {
  const router = useRouter();
  const { entries } = useEntries();
  const colors = useColors();

  const handleEntryPress = (id: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push(`/entry/${id}`);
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

  const renderEntry = ({ item }: { item: any }) => (
    <Pressable
      onPress={() => handleEntryPress(item.id)}
      style={({ pressed }) => [
        {
          opacity: pressed ? 0.7 : 1,
        },
      ]}
      className="bg-surface rounded-xl p-4 mb-3 border border-border"
    >
      <View className="flex-row items-start gap-3">
        <Text className="text-2xl">{getEntryIcon(item.type)}</Text>
        <View className="flex-1">
          <View className="flex-row items-center justify-between gap-2 mb-1">
            <Text className="text-sm font-semibold text-foreground capitalize flex-1">
              {item.type} Entry
            </Text>
            <Text className="text-xs text-muted">{getRelativeTime(item.createdAt)}</Text>
          </View>
          {item.title && (
            <Text className="text-sm font-medium text-foreground mb-1" numberOfLines={1}>
              {item.title}
            </Text>
          )}
          {item.content && (
            <Text className="text-sm text-muted" numberOfLines={2}>
              {item.content}
            </Text>
          )}
          {!item.content && (
            <Text className="text-sm text-muted italic">
              {item.type === "voice" ? "Audio entry" : "Video entry"}
            </Text>
          )}
          <Text className="text-xs text-muted mt-2">{formatDate(item.createdAt)}</Text>
        </View>
      </View>
    </Pressable>
  );

  return (
    <ScreenContainer className="bg-background">
      <View className="flex-1 gap-4 p-6">
        <View className="gap-2 mb-2">
          <Text className="text-3xl font-bold text-foreground">Your Reflections</Text>
          <Text className="text-base text-muted">
            {entries.length} {entries.length === 1 ? "entry" : "entries"} total
          </Text>
        </View>

        {entries.length === 0 ? (
          <View className="flex-1 items-center justify-center gap-4">
            <Text className="text-4xl">📝</Text>
            <Text className="text-lg font-semibold text-foreground text-center">
              No entries yet
            </Text>
            <Text className="text-sm text-muted text-center">
              Start your first reflection to begin your journaling journey.
            </Text>
          </View>
        ) : (
          <FlatList
            data={entries}
            renderItem={renderEntry}
            keyExtractor={(item) => item.id}
            scrollEnabled={true}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </ScreenContainer>
  );
}
