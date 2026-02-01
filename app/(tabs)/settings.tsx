import { ScrollView, Text, View, Pressable, Switch, Alert } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useState, useEffect } from "react";
import * as Haptics from "expo-haptics";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNightMode } from "@/lib/night-mode-context";

export default function SettingsScreen() {
  const colors = useColors();
  const colorScheme = useColorScheme();
  const [theme, setTheme] = useState<"light" | "dark" | "auto">(colorScheme || "auto");
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const { isNightMode, setNightMode } = useNightMode();

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const saved = await AsyncStorage.getItem("inward_settings");
      if (saved) {
        const settings = JSON.parse(saved);
        if (settings.theme) setTheme(settings.theme);
        if (settings.notificationsEnabled !== undefined) {
          setNotificationsEnabled(settings.notificationsEnabled);
        }
      }
    } catch (error) {
      console.error("Failed to load settings:", error);
    }
  };

  const saveSettings = async (newSettings: any) => {
    try {
      const current = await AsyncStorage.getItem("inward_settings");
      const settings = current ? JSON.parse(current) : {};
      const updated = { ...settings, ...newSettings };
      await AsyncStorage.setItem("inward_settings", JSON.stringify(updated));
    } catch (error) {
      console.error("Failed to save settings:", error);
    }
  };

  const handleThemeChange = (newTheme: "light" | "dark" | "auto") => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setTheme(newTheme);
    saveSettings({ theme: newTheme });
  };

  const handleNotificationsToggle = (value: boolean) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setNotificationsEnabled(value);
    saveSettings({ notificationsEnabled: value });
  };

  const handleNightModeToggle = async (value: boolean) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    try {
      await setNightMode(value);
    } catch (error) {
      console.error("Failed to toggle night mode:", error);
    }
  };

  const SettingRow = ({
    label,
    description,
    onPress,
  }: {
    label: string;
    description?: string;
    onPress?: () => void;
  }) => (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        {
          opacity: pressed ? 0.7 : 1,
        },
      ]}
      className="py-4 border-b border-border"
    >
      <View className="gap-1">
        <Text className="text-base font-semibold text-foreground">{label}</Text>
        {description && <Text className="text-sm text-muted">{description}</Text>}
      </View>
    </Pressable>
  );

  return (
    <ScreenContainer className="bg-background">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        <View className="flex-1 gap-6 p-6">
          <View className="gap-2">
            <Text className="text-3xl font-bold text-foreground">Settings</Text>
            <Text className="text-base text-muted">Customize your Inward experience</Text>
          </View>

          {/* Appearance Section */}
          <View className="gap-3">
            <Text className="text-sm font-semibold text-muted uppercase tracking-wider">
              Appearance
            </Text>
            <View className="bg-surface rounded-2xl p-6 border border-border gap-4">
              {/* Night Mode Toggle */}
              <View className="flex-row items-center justify-between pb-4 border-b border-border">
                <View className="flex-1 gap-1">
                  <Text className="text-base font-semibold text-foreground">Night Mode</Text>
                  <Text className="text-sm text-muted">Reduce eye strain in low-light environments</Text>
                </View>
                <Switch
                  value={isNightMode}
                  onValueChange={handleNightModeToggle}
                  trackColor={{ false: colors.border, true: colors.primary }}
                  thumbColor={isNightMode ? colors.primary : colors.muted}
                />
              </View>

              <View className="gap-3 pt-4">
                <Text className="text-sm font-semibold text-foreground">Theme</Text>
                <View className="gap-2">
                  <Pressable
                    onPress={() => handleThemeChange("light")}
                    style={({ pressed }) => [
                      {
                        backgroundColor: theme === "light" ? colors.primary : colors.background,
                        opacity: pressed ? 0.9 : 1,
                        borderColor: theme === "light" ? colors.primary : colors.border,
                      },
                    ]}
                    className="py-3 px-4 rounded-lg border items-center"
                  >
                    <Text
                      className="font-semibold"
                      style={{
                        color: theme === "light" ? "white" : colors.foreground,
                      }}
                    >
                      ☀️ Light
                    </Text>
                  </Pressable>

                  <Pressable
                    onPress={() => handleThemeChange("dark")}
                    style={({ pressed }) => [
                      {
                        backgroundColor: theme === "dark" ? colors.primary : colors.background,
                        opacity: pressed ? 0.9 : 1,
                        borderColor: theme === "dark" ? colors.primary : colors.border,
                      },
                    ]}
                    className="py-3 px-4 rounded-lg border items-center"
                  >
                    <Text
                      className="font-semibold"
                      style={{
                        color: theme === "dark" ? "white" : colors.foreground,
                      }}
                    >
                      🌙 Dark
                    </Text>
                  </Pressable>

                  <Pressable
                    onPress={() => handleThemeChange("auto")}
                    style={({ pressed }) => [
                      {
                        backgroundColor: theme === "auto" ? colors.primary : colors.background,
                        opacity: pressed ? 0.9 : 1,
                        borderColor: theme === "auto" ? colors.primary : colors.border,
                      },
                    ]}
                    className="py-3 px-4 rounded-lg border items-center"
                  >
                    <Text
                      className="font-semibold"
                      style={{
                        color: theme === "auto" ? "white" : colors.foreground,
                      }}
                    >
                      🔄 Auto
                    </Text>
                  </Pressable>
                </View>
              </View>
            </View>
          </View>

          {/* Notifications Section */}
          <View className="gap-3">
            <Text className="text-sm font-semibold text-muted uppercase tracking-wider">
              Notifications
            </Text>
            <View className="bg-surface rounded-2xl p-6 border border-border">
              <View className="flex-row items-center justify-between">
                <View className="flex-1 gap-1">
                  <Text className="text-base font-semibold text-foreground">
                    Daily Reminders
                  </Text>
                  <Text className="text-sm text-muted">
                    Get reminded to journal every day
                  </Text>
                </View>
                <Switch
                  value={notificationsEnabled}
                  onValueChange={handleNotificationsToggle}
                  trackColor={{ false: colors.border, true: colors.primary }}
                  thumbColor={notificationsEnabled ? colors.primary : colors.muted}
                />
              </View>
            </View>
          </View>

          {/* Privacy & Data Section */}
          <View className="gap-3">
            <Text className="text-sm font-semibold text-muted uppercase tracking-wider">
              Privacy & Data
            </Text>
            <View className="bg-surface rounded-2xl p-6 border border-border gap-4">
              <SettingRow
                label="Your Data"
                description="All entries are stored locally on your device"
              />
              <SettingRow
                label="Privacy Policy"
                description="Read our privacy policy"
                onPress={() => {
                  Alert.alert(
                    "Privacy Policy",
                    "Inward respects your privacy. All journal entries are stored locally on your device and are never sent to external servers. Your data is yours alone."
                  );
                }}
              />
              <SettingRow
                label="Terms of Service"
                description="Read our terms of service"
                onPress={() => {
                  Alert.alert(
                    "Terms of Service",
                    "By using Inward, you agree to use this app for personal journaling purposes. We are not responsible for any data loss."
                  );
                }}
              />
            </View>
          </View>

          {/* About Section */}
          <View className="gap-3">
            <Text className="text-sm font-semibold text-muted uppercase tracking-wider">
              About
            </Text>
            <View className="bg-surface rounded-2xl p-6 border border-border gap-4">
              <View className="flex-row justify-between items-center py-2">
                <Text className="text-sm text-muted">App Name</Text>
                <Text className="text-sm font-semibold text-foreground">Inward</Text>
              </View>
              <View className="flex-row justify-between items-center py-2 border-t border-border pt-4">
                <Text className="text-sm text-muted">Version</Text>
                <Text className="text-sm font-semibold text-foreground">1.0.0</Text>
              </View>
              <View className="flex-row justify-between items-center py-2 border-t border-border pt-4">
                <Text className="text-sm text-muted">Build</Text>
                <Text className="text-sm font-semibold text-foreground">1</Text>
              </View>
            </View>
          </View>

          {/* Support Section */}
          <View className="gap-3">
            <Text className="text-sm font-semibold text-muted uppercase tracking-wider">
              Support
            </Text>
            <Pressable
              onPress={() => {
                Alert.alert(
                  "Contact Support",
                  "For support, feedback, or feature requests, please reach out to us at support@inward.app"
                );
              }}
              style={({ pressed }) => [
                {
                  opacity: pressed ? 0.7 : 1,
                },
              ]}
              className="bg-surface rounded-2xl p-6 border border-border items-center"
            >
              <Text className="text-base font-semibold text-primary">Get Help</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
