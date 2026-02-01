import { View, Text, Pressable } from "react-native";
import { useColors } from "@/hooks/use-colors";
import { MoodType } from "@/lib/entry-context";
import * as Haptics from "expo-haptics";

const MOODS: { type: MoodType; emoji: string; label: string }[] = [
  { type: "happy", emoji: "😊", label: "Happy" },
  { type: "calm", emoji: "😌", label: "Calm" },
  { type: "thoughtful", emoji: "🤔", label: "Thoughtful" },
  { type: "grateful", emoji: "🙏", label: "Grateful" },
  { type: "inspired", emoji: "✨", label: "Inspired" },
  { type: "reflective", emoji: "💭", label: "Reflective" },
  { type: "peaceful", emoji: "☮️", label: "Peaceful" },
];

interface MoodSelectorProps {
  selectedMood?: MoodType;
  onMoodChange: (mood: MoodType) => void;
}

export function MoodSelector({ selectedMood, onMoodChange }: MoodSelectorProps) {
  const colors = useColors();

  const handleMoodPress = (mood: MoodType) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onMoodChange(mood);
  };

  return (
    <View className="gap-3">
      <Text className="text-sm font-semibold text-foreground">How are you feeling?</Text>
      <View className="flex-row flex-wrap gap-2">
        {MOODS.map((mood) => (
          <Pressable
            key={mood.type}
            onPress={() => handleMoodPress(mood.type)}
            style={({ pressed }) => [
              {
                backgroundColor:
                  selectedMood === mood.type ? colors.primary : colors.surface,
                borderColor: selectedMood === mood.type ? colors.primary : colors.border,
                opacity: pressed ? 0.8 : 1,
              },
            ]}
            className="px-3 py-2 rounded-full border items-center flex-row gap-1"
          >
            <Text className="text-lg">{mood.emoji}</Text>
            <Text
              className="text-xs font-semibold"
              style={{
                color:
                  selectedMood === mood.type ? "white" : colors.foreground,
              }}
            >
              {mood.label}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}
