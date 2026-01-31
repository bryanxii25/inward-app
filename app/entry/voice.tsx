import { ScrollView, Text, View, Pressable, Alert } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useEntries } from "@/lib/entry-context";
import { useColors } from "@/hooks/use-colors";
import { useState, useEffect } from "react";
import * as Haptics from "expo-haptics";
import { useAudioPlayer, setAudioModeAsync } from "expo-audio";
import * as FileSystem from "expo-file-system/legacy";

export default function VoiceEntryScreen() {
  const router = useRouter();
  const { addEntry } = useEntries();
  const colors = useColors();
  const [recording, setRecording] = useState<any>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const [recordedUri, setRecordedUri] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  // Initialize audio mode
  useEffect(() => {
    const initAudio = async () => {
      try {
        await setAudioModeAsync({ playsInSilentMode: true });
      } catch (error) {
        console.error("Failed to set audio mode:", error);
      }
    };
    initAudio();
  }, []);

  // Timer for recording duration
  useEffect(() => {
    let interval: any;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingDuration((prev) => prev + 1);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRecording]);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const startRecording = async () => {
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

      const recording = new (require("expo-audio").Recording)();
      await recording.prepareToRecordAsync({
        android: {
          extension: ".m4a",
          outputFormat: require("expo-audio").AndroidAudioFormat.MPEG_4,
          audioEncoder: require("expo-audio").AndroidAudioEncoder.AAC,
          sampleRate: 44100,
          numberOfChannels: 2,
          bitRate: 128000,
        },
        ios: {
          extension: ".m4a",
          outputFormat: require("expo-audio").IOSAudioFormat.MPEG4AAC,
          audioQuality: require("expo-audio").IOSAudioQuality.High,
          sampleRate: 44100,
          numberOfChannels: 2,
          bitRate: 128000,
          linearPCMBitDepth: 16,
          linearPCMIsBigEndian: false,
          linearPCMIsFloat: false,
        },
        web: {
          mimeType: "audio/webm",
          bitsPerSecond: 128000,
        },
      });

      await recording.startAsync();
      setRecording(recording);
      setIsRecording(true);
      setRecordingDuration(0);
    } catch (error) {
      console.error("Failed to start recording:", error);
      Alert.alert("Error", "Failed to start recording. Please try again.");
    }
  };

  const stopRecording = async () => {
    try {
      if (!recording) return;

      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

      await recording.stopAndUnloadAsync();
      const uri = recording.getURI();
      setRecordedUri(uri);
      setIsRecording(false);
      setRecording(null);
    } catch (error) {
      console.error("Failed to stop recording:", error);
      Alert.alert("Error", "Failed to stop recording. Please try again.");
    }
  };

  const handleSave = async () => {
    if (!recordedUri) {
      Alert.alert("No Recording", "Please record something before saving.");
      return;
    }

    try {
      setSaving(true);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

      // Read the file as base64 for storage
      const fileContent = await FileSystem.readAsStringAsync(recordedUri, {
        encoding: FileSystem.EncodingType.Base64,
      });

      await addEntry({
        type: "voice",
        mediaUri: fileContent,
        mediaType: "audio",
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

  const handleRetry = () => {
    setRecordedUri(null);
    setRecordingDuration(0);
  };

  return (
    <ScreenContainer className="bg-background">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        <View className="flex-1 gap-6 p-6 items-center justify-center">
          <View className="gap-2 items-center">
            <Text className="text-3xl font-bold text-foreground">Record Your Thoughts</Text>
            <Text className="text-base text-muted">Speak freely and naturally</Text>
          </View>

          {/* Recording Area */}
          <View className="w-full gap-6 items-center py-8">
            {/* Timer Display */}
            <Text className="text-5xl font-bold text-primary">
              {formatDuration(recordingDuration)}
            </Text>

            {/* Record Button */}
            <Pressable
              onPress={isRecording ? stopRecording : startRecording}
              disabled={saving || !!recordedUri}
              style={({ pressed }) => [
                {
                  width: 120,
                  height: 120,
                  borderRadius: 60,
                  backgroundColor: isRecording ? colors.error : colors.primary,
                  opacity: pressed && !saving && !recordedUri ? 0.9 : saving || recordedUri ? 0.6 : 1,
                  transform: [{ scale: pressed && !saving && !recordedUri ? 0.95 : 1 }],
                },
              ]}
              className="items-center justify-center"
            >
              <Text className="text-5xl">{isRecording ? "⏹️" : "🎤"}</Text>
            </Pressable>

            {/* Status Text */}
            {isRecording && (
              <View className="flex-row items-center gap-2">
                <View className="w-2 h-2 rounded-full bg-error animate-pulse" />
                <Text className="text-sm font-semibold text-foreground">Recording...</Text>
              </View>
            )}

            {recordedUri && (
              <View className="gap-2 items-center">
                <Text className="text-sm font-semibold text-success">✓ Recording saved</Text>
                <Text className="text-xs text-muted">Duration: {formatDuration(recordingDuration)}</Text>
              </View>
            )}
          </View>

          {/* Action Buttons */}
          <View className="w-full gap-3 mt-auto">
            {recordedUri ? (
              <>
                <Pressable
                  onPress={handleSave}
                  disabled={saving}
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

                <Pressable
                  onPress={handleRetry}
                  style={({ pressed }) => [
                    {
                      opacity: pressed ? 0.7 : 1,
                    },
                  ]}
                  className="w-full py-3 rounded-full items-center justify-center border border-border bg-surface"
                >
                  <Text className="text-base font-semibold text-foreground">Discard & Retry</Text>
                </Pressable>
              </>
            ) : (
              <Pressable
                onPress={() => router.back()}
                style={({ pressed }) => [
                  {
                    opacity: pressed ? 0.7 : 1,
                  },
                ]}
                className="w-full py-3 rounded-full items-center justify-center border border-border bg-surface"
              >
                <Text className="text-base font-semibold text-foreground">Cancel</Text>
              </Pressable>
            )}
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
