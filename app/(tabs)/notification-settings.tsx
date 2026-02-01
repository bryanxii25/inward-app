import { ScrollView, Text, View, Pressable, Switch, ActivityIndicator } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useEffect, useState } from "react";
import * as Haptics from "expo-haptics";
import {
  getNotificationSettings,
  updateNotificationSettings,
  requestNotificationPermissions,
  type NotificationSettings,
} from "@/lib/notification-service";

export default function NotificationSettingsScreen() {
  const colors = useColors();
  const [settings, setSettings] = useState<NotificationSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [hasPermission, setHasPermission] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const loaded = await getNotificationSettings();
      setSettings(loaded);
      setLoading(false);
    } catch (error) {
      console.error("Failed to load settings:", error);
      setLoading(false);
    }
  };

  const handleToggleMorning = async (value: boolean) => {
    if (!settings) return;

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSaving(true);

    try {
      const updated = { ...settings, morningEnabled: value };
      await updateNotificationSettings(updated);
      setSettings(updated);
    } catch (error) {
      console.error("Failed to update morning setting:", error);
    } finally {
      setSaving(false);
    }
  };

  const handleToggleEvening = async (value: boolean) => {
    if (!settings) return;

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSaving(true);

    try {
      const updated = { ...settings, eveningEnabled: value };
      await updateNotificationSettings(updated);
      setSettings(updated);
    } catch (error) {
      console.error("Failed to update evening setting:", error);
    } finally {
      setSaving(false);
    }
  };

  const handleRequestPermissions = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    const granted = await requestNotificationPermissions();
    setHasPermission(granted);

    if (granted) {
      // Re-schedule notifications
      if (settings) {
        setSaving(true);
        try {
          await updateNotificationSettings(settings);
        } catch (error) {
          console.error("Failed to reschedule notifications:", error);
        } finally {
          setSaving(false);
        }
      }
    }
  };

  if (loading || !settings) {
    return (
      <ScreenContainer className="flex-1 items-center justify-center">
        <ActivityIndicator size="large" color={colors.primary} />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer className="bg-background">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        <View className="flex-1 gap-6 p-6">
          {/* Header */}
          <View className="gap-2">
            <Text className="text-3xl font-bold text-foreground">Notification Settings</Text>
            <Text className="text-base text-muted">
              Customize when you receive daily journaling prompts
            </Text>
          </View>

          {/* Permission Notice */}
          {!hasPermission && (
            <View className="bg-warning/10 rounded-lg p-4 border border-warning gap-3">
              <Text className="text-sm font-semibold text-warning">Notifications Disabled</Text>
              <Text className="text-sm text-warning leading-relaxed">
                Enable notifications to receive daily journaling prompts at your preferred times.
              </Text>
              <Pressable
                onPress={handleRequestPermissions}
                style={({ pressed }) => [
                  {
                    backgroundColor: colors.primary,
                    opacity: pressed ? 0.9 : 1,
                  },
                ]}
                className="py-2 px-4 rounded-lg items-center"
              >
                <Text className="text-sm font-semibold text-white">Enable Notifications</Text>
              </Pressable>
            </View>
          )}

          {/* Morning Check-in */}
          <View className="bg-surface rounded-2xl p-6 border border-border gap-4">
            <View className="flex-row items-center justify-between">
              <View className="flex-1 gap-2">
                <Text className="text-lg font-semibold text-foreground">🌅 Morning Check-in</Text>
                <Text className="text-sm text-muted">
                  Start your day with intention and reflection
                </Text>
              </View>
              <Switch
                value={settings.morningEnabled}
                onValueChange={handleToggleMorning}
                disabled={saving}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor={settings.morningEnabled ? colors.primary : colors.muted}
              />
            </View>

            {settings.morningEnabled && (
              <View className="pt-4 border-t border-border">
                <View className="flex-row items-center justify-between">
                  <Text className="text-sm text-muted">Time</Text>
                  <Text className="text-sm font-semibold text-foreground">
                    {settings.morningTime}
                  </Text>
                </View>
              </View>
            )}
          </View>

          {/* Evening Check-in */}
          <View className="bg-surface rounded-2xl p-6 border border-border gap-4">
            <View className="flex-row items-center justify-between">
              <View className="flex-1 gap-2">
                <Text className="text-lg font-semibold text-foreground">🌙 Evening Check-in</Text>
                <Text className="text-sm text-muted">
                  Reflect on your day and process your emotions
                </Text>
              </View>
              <Switch
                value={settings.eveningEnabled}
                onValueChange={handleToggleEvening}
                disabled={saving}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor={settings.eveningEnabled ? colors.primary : colors.muted}
              />
            </View>

            {settings.eveningEnabled && (
              <View className="pt-4 border-t border-border">
                <View className="flex-row items-center justify-between">
                  <Text className="text-sm text-muted">Time</Text>
                  <Text className="text-sm font-semibold text-foreground">
                    {settings.eveningTime}
                  </Text>
                </View>
              </View>
            )}
          </View>

          {/* Info */}
          <View className="bg-primary/10 rounded-lg p-4 border border-primary/20 gap-2">
            <Text className="text-sm font-semibold text-primary">💡 How It Works</Text>
            <Text className="text-sm text-primary/80 leading-relaxed">
              You'll receive personalized journaling prompts at your chosen times. Each prompt is
              designed to inspire deeper reflection and self-discovery. Tap the notification to
              open the app and start journaling.
            </Text>
          </View>

          {/* Status */}
          {saving && (
            <View className="flex-row items-center justify-center gap-2">
              <ActivityIndicator size="small" color={colors.primary} />
              <Text className="text-sm text-muted">Saving settings...</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
