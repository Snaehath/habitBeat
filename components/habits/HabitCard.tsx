import React from "react";
import { View, Text, Pressable } from "react-native";
import { Check, Flame, Clock } from "lucide-react-native";
import { Habit } from "@/types/habit";
import { getTodayDateString } from "@/utils/date";

interface HabitCardProps {
  habit: Habit;
  onToggle: (id: string) => void;
  onEdit: (habit: Habit) => void;
}

export const HabitCard: React.FC<HabitCardProps> = ({ habit, onToggle, onEdit }) => {
  const today = getTodayDateString();
  const isCompleted = (habit.completedDates || []).includes(today);

  return (
    <Pressable
      onPress={() => onEdit(habit)}
      style={({ pressed }) => [
        {
          backgroundColor: "#1e293b",
          borderWidth: 1,
          borderColor: "rgba(51, 65, 85, 0.6)",
          paddingVertical: 12,
          paddingHorizontal: 14,
          borderRadius: 20,
          marginBottom: 8,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          transform: [{ scale: pressed ? 0.98 : 1 }],
        },
      ]}
    >
      <View style={{ flexDirection: "row", alignItems: "center", flex: 1, marginRight: 10 }}>
        <View
          style={{
            backgroundColor: `${habit.color || "#6366f1"}20`,
            width: 40,
            height: 40,
            borderRadius: 14,
            alignItems: "center",
            justifyContent: "center",
            marginRight: 12,
            borderWidth: 1,
            borderColor: "rgba(51, 65, 85, 0.4)",
          }}
        >
          <Flame size={20} color={habit.color || "#818cf8"} />
        </View>

        <View style={{ flex: 1 }}>
          <Text style={{ color: "#ffffff", fontWeight: "700", fontSize: 15, marginBottom: 2 }}>{habit.title}</Text>

          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <View style={{ flexDirection: "row", alignItems: "center", backgroundColor: "rgba(245, 158, 11, 0.1)", paddingHorizontal: 6, paddingVertical: 2, borderRadius: 999, marginRight: 8 }}>
              <Flame size={11} color="#f59e0b" />
              <Text style={{ color: "#fbbf24", fontWeight: "700", fontSize: 11, marginLeft: 3 }}>
                {habit.currentStreak || 0}d streak
              </Text>
            </View>

            {habit.reminderIntervalHours ? (
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Clock size={11} color="#818cf8" style={{ marginRight: 3 }} />
                <Text style={{ color: "#94a3b8", fontSize: 11, fontWeight: "600" }}>
                  Every {habit.reminderIntervalHours}h
                </Text>
              </View>
            ) : null}
          </View>
        </View>
      </View>

      <Pressable
        onPress={(e) => {
          e.stopPropagation();
          onToggle(habit.id);
        }}
        hitSlop={10}
        style={({ pressed }) => [
          {
            width: 38,
            height: 38,
            borderRadius: 19,
            alignItems: "center",
            justifyContent: "center",
            borderWidth: 2,
            backgroundColor: isCompleted ? "#4f46e5" : "rgba(15, 23, 42, 0.6)",
            borderColor: isCompleted ? "#6366f1" : "#475569",
            transform: [{ scale: pressed ? 0.9 : 1 }],
          },
        ]}
      >
        {isCompleted ? <Check size={18} color="#ffffff" strokeWidth={3} /> : null}
      </Pressable>
    </Pressable>
  );
};
