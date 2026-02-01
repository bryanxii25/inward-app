import { View, Text, Pressable, Share } from "react-native";
import { useColors } from "@/hooks/use-colors";
import * as Haptics from "expo-haptics";

interface QuoteCardProps {
  quote: string;
  author?: string;
  onShare?: () => void;
}

export function QuoteCard({ quote, author, onShare }: QuoteCardProps) {
  const colors = useColors();

  const handleShare = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    try {
      const shareText = author ? `"${quote}"\n— ${author}` : `"${quote}"`;
      await Share.share({
        message: shareText,
        title: "Share from Inward",
      });
      onShare?.();
    } catch (error) {
      console.error("Error sharing quote:", error);
    }
  };

  return (
    <View
      className="rounded-2xl p-6 border"
      style={{
        backgroundColor: colors.surface,
        borderColor: colors.border,
      }}
    >
      {/* Decorative quote marks */}
      <Text className="text-4xl font-bold mb-2" style={{ color: colors.primary }}>
        "
      </Text>

      {/* Quote text */}
      <Text
        className="text-lg leading-relaxed mb-4 font-medium"
        style={{ color: colors.foreground }}
      >
        {quote}
      </Text>

      {/* Author if provided */}
      {author && (
        <Text
          className="text-sm italic mb-4"
          style={{ color: colors.muted }}
        >
          — {author}
        </Text>
      )}

      {/* Share button */}
      <Pressable
        onPress={handleShare}
        style={({ pressed }) => [
          {
            backgroundColor: colors.primary,
            opacity: pressed ? 0.9 : 1,
          },
        ]}
        className="py-3 px-4 rounded-lg items-center"
      >
        <Text className="text-white font-semibold">Share Quote</Text>
      </Pressable>
    </View>
  );
}
