import { ScrollView, Text, View, Pressable, FlatList } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useEffect, useState } from "react";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import { useEntries } from "@/lib/entry-context";

interface CalendarDay {
  date: Date;
  day: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  entryCount: number;
}

export default function CalendarScreen() {
  const colors = useColors();
  const router = useRouter();
  const { entries } = useEntries();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [calendarDays, setCalendarDays] = useState<CalendarDay[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedDayEntries, setSelectedDayEntries] = useState<any[]>([]);

  useEffect(() => {
    generateCalendar();
  }, [currentDate, entries]);

  const generateCalendar = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    // Get first day of month and number of days
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days: CalendarDay[] = [];

    // Add previous month's days
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      const date = new Date(year, month - 1, prevMonthLastDay - i);
      days.push({
        date,
        day: prevMonthLastDay - i,
        isCurrentMonth: false,
        isToday: false,
        entryCount: 0,
      });
    }

    // Add current month's days
    const today = new Date();
    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(year, month, i);
      const isToday =
        date.toDateString() === today.toDateString();

      // Count entries for this day
      const dayEntries = entries.filter((entry) => {
        const entryDate = new Date(entry.createdAt);
        return entryDate.toDateString() === date.toDateString();
      });

      days.push({
        date,
        day: i,
        isCurrentMonth: true,
        isToday,
        entryCount: dayEntries.length,
      });
    }

    // Add next month's days
    const remainingDays = 42 - days.length; // 6 weeks * 7 days
    for (let i = 1; i <= remainingDays; i++) {
      const date = new Date(year, month + 1, i);
      days.push({
        date,
        day: i,
        isCurrentMonth: false,
        isToday: false,
        entryCount: 0,
      });
    }

    setCalendarDays(days);
  };

  const handleDayPress = (day: CalendarDay) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedDate(day.date);

    // Get entries for selected day
    const dayEntries = entries.filter((entry) => {
      const entryDate = new Date(entry.createdAt);
      return entryDate.toDateString() === day.date.toDateString();
    });

    setSelectedDayEntries(dayEntries);
  };

  const handlePreviousMonth = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
    setSelectedDate(null);
    setSelectedDayEntries([]);
  };

  const handleNextMonth = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
    setSelectedDate(null);
    setSelectedDayEntries([]);
  };

  const handleViewEntry = (entryId: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.push(`/entry/${entryId}`);
  };

  const monthName = currentDate.toLocaleString("default", { month: "long", year: "numeric" });
  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <ScreenContainer className="bg-background">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        <View className="flex-1 gap-6 p-6">
          {/* Header */}
          <View className="gap-2">
            <Text className="text-3xl font-bold text-foreground">Calendar</Text>
            <Text className="text-base text-muted">Track and review your entries by date</Text>
          </View>

          {/* Month Navigation */}
          <View className="flex-row items-center justify-between">
            <Pressable
              onPress={handlePreviousMonth}
              style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
              className="p-2"
            >
              <Text className="text-2xl">←</Text>
            </Pressable>

            <Text className="text-xl font-bold text-foreground">{monthName}</Text>

            <Pressable
              onPress={handleNextMonth}
              style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
              className="p-2"
            >
              <Text className="text-2xl">→</Text>
            </Pressable>
          </View>

          {/* Calendar Grid */}
          <View className="bg-surface rounded-2xl p-4 border border-border overflow-hidden">
            {/* Week Day Headers */}
            <View className="flex-row mb-2">
              {weekDays.map((day) => (
                <View key={day} className="flex-1 items-center py-2">
                  <Text className="text-xs font-semibold text-muted uppercase">{day}</Text>
                </View>
              ))}
            </View>

            {/* Calendar Days Grid */}
            <View>
              {Array.from({ length: Math.ceil(calendarDays.length / 7) }).map((_, weekIndex) => (
                <View key={weekIndex} className="flex-row">
                  {calendarDays.slice(weekIndex * 7, (weekIndex + 1) * 7).map((day, dayIndex) => (
                    <Pressable
                      key={`${day.date.toISOString()}-${dayIndex}`}
                      onPress={() => handleDayPress(day)}
                      style={({ pressed }) => [
                        {
                          backgroundColor:
                            selectedDate?.toDateString() === day.date.toDateString()
                              ? colors.primary
                              : day.isToday
                                ? colors.primary + "20"
                                : day.isCurrentMonth
                                  ? colors.surface
                                  : "transparent",
                          opacity: pressed ? 0.8 : 1,
                          borderColor:
                            day.isToday && selectedDate?.toDateString() !== day.date.toDateString()
                              ? colors.primary
                              : "transparent",
                          borderWidth: day.isToday ? 2 : 0,
                        },
                      ]}
                      className="flex-1 aspect-square items-center justify-center rounded-lg border m-1"
                    >
                      <View className="items-center gap-1">
                        <Text
                          className="text-sm font-semibold"
                          style={{
                            color:
                              selectedDate?.toDateString() === day.date.toDateString()
                                ? "white"
                                : day.isCurrentMonth
                                  ? colors.foreground
                                  : colors.muted,
                          }}
                        >
                          {day.day}
                        </Text>
                        {day.entryCount > 0 && (
                          <View
                            className="rounded-full px-1.5 py-0.5"
                            style={{
                              backgroundColor:
                                selectedDate?.toDateString() === day.date.toDateString()
                                  ? "rgba(255,255,255,0.3)"
                                  : colors.primary + "30",
                            }}
                          >
                            <Text
                              className="text-xs font-semibold"
                              style={{
                                color:
                                  selectedDate?.toDateString() === day.date.toDateString()
                                    ? "white"
                                    : colors.primary,
                              }}
                            >
                              {day.entryCount}
                            </Text>
                          </View>
                        )}
                      </View>
                    </Pressable>
                  ))}
                </View>
              ))}
            </View>
          </View>

          {/* Selected Day Entries */}
          {selectedDate && (
            <View className="gap-3">
              <View className="flex-row items-center justify-between">
                <Text className="text-lg font-semibold text-foreground">
                  {selectedDate.toLocaleDateString("default", {
                    weekday: "long",
                    month: "short",
                    day: "numeric",
                  })}
                </Text>
                <Text className="text-sm text-muted">{selectedDayEntries.length} entries</Text>
              </View>

              {selectedDayEntries.length > 0 ? (
                <FlatList
                  data={selectedDayEntries}
                  keyExtractor={(item) => item.id}
                  scrollEnabled={false}
                  renderItem={({ item }) => (
                    <Pressable
                      onPress={() => handleViewEntry(item.id)}
                      style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
                      className="bg-surface rounded-xl p-4 border border-border mb-2"
                    >
                      <View className="gap-2">
                        <View className="flex-row items-center justify-between">
                          <View className="flex-row items-center gap-2">
                            <Text className="text-lg">
                              {item.type === "text"
                                ? "📝"
                                : item.type === "voice"
                                  ? "🎙️"
                                  : "🎥"}
                            </Text>
                            <Text className="text-xs font-semibold text-muted uppercase">
                              {item.type}
                            </Text>
                          </View>
                          <Text className="text-xs text-muted">
                            {new Date(item.createdAt).toLocaleTimeString("default", {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </Text>
                        </View>
                        {item.title && (
                          <Text className="text-sm font-semibold text-foreground">
                            {item.title}
                          </Text>
                        )}
                        {item.content && (
                          <Text
                            className="text-sm text-muted"
                            numberOfLines={2}
                          >
                            {item.content}
                          </Text>
                        )}
                      </View>
                    </Pressable>
                  )}
                />
              ) : (
                <View className="bg-surface rounded-lg p-4 border border-border items-center">
                  <Text className="text-sm text-muted">No entries for this day</Text>
                </View>
              )}
            </View>
          )}

          {/* Stats */}
          <View className="bg-primary/10 rounded-lg p-4 border border-primary/20 gap-2">
            <Text className="text-sm font-semibold text-primary">📊 This Month</Text>
            <Text className="text-sm text-primary/80">
              {entries.filter((e) => {
                const entryDate = new Date(e.createdAt);
                return (
                  entryDate.getMonth() === currentDate.getMonth() &&
                  entryDate.getFullYear() === currentDate.getFullYear()
                );
              }).length}{" "}
              entries recorded
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
