import { ScrollView, Text, View, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import * as Haptics from "expo-haptics";

export default function NewEntryScreen() {
  const router = useRouter();
  const colors = useColors();

  const handleEntryTypeSelect = (type: "text" | "voice" | "video") => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push(`/entry/${type}`);
  };

  const EntryTypeCard = ({
    icon,
    title,
    description,
    type,
  }: {
    icon: string;
    title: string;
    description: string;
    type: "text" | "voice" | "video";
  }) => (
    <Pressable
      onPress={() => handleEntryTypeSelect(type)}
      style={({ pressed }) => [
        {
          backgroundColor: pressed ? colors.surface : colors.background,
          opacity: pressed ? 0.8 : 1,
          transform: [{ scale: pressed ? 0.98 : 1 }],
          borderColor: pressed ? colors.primary : colors.border,
        },
      ]}
      className="rounded-2xl p-6 mb-4 border-2 items-center gap-4"
    >
      <Text className="text-5xl">{icon}</Text>
      <View className="gap-2 items-center">
        <Text className="text-2xl font-bold text-foreground">{title}</Text>
        <Text className="text-sm text-muted text-center">{description}</Text>
      </View>
      <View
        className="mt-2 px-4 py-2 rounded-full"
        style={{ backgroundColor: colors.primary }}
      >
        <Text className="text-xs font-semibold text-white">Select</Text>
      </View>
    </Pressable>
  );

  return (
    <ScreenContainer className="bg-background">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        <View className="flex-1 gap-6 p-6">
          <View className="gap-2">
            <Text className="text-3xl font-bold text-foreground">
              How would you like to reflect today?
            </Text>
            <Text className="text-base text-muted">
              Choose the way that feels most natural to you.
            </Text>
          </View>

          <View className="gap-4 mt-4">
            <EntryTypeCard
              icon="✏️"
              title="Write"
              description="Express your thoughts through writing. Perfect for detailed reflections."
              type="text"
            />

            <EntryTypeCard
              icon="🎤"
              title="Voice"
              description="Record your voice. Speak freely and naturally about your day."
              type="voice"
            />

            <EntryTypeCard
              icon="📹"
              title="Video"
              description="Capture yourself on video. See your emotions and expressions."
              type="video"
            />
          </View>

          <View className="mt-4 p-4 bg-surface rounded-xl border border-border">
            <Text className="text-xs text-muted uppercase tracking-wider font-semibold mb-2">
              Tip
            </Text>
            <Text className="text-sm text-muted leading-relaxed">
              There's no right or wrong way to journal. Use whichever method feels most authentic
              to you in this moment.
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
