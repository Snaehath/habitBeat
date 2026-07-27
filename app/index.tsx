import React, { useState } from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Plus, Sparkles } from "lucide-react-native";
import { useRouter } from "expo-router";

import { useHabits } from "@/hooks/useHabits";
import { useSettingsStore } from "@/store/settingsStore";
import { useToastStore } from "@/store/toastStore";
import { Habit } from "@/types/habit";

import { DashboardHeader } from "@/components/habits/DashboardHeader";
import { StatsOverview } from "@/components/habits/StatsOverview";
import { HabitCard } from "@/components/habits/HabitCard";
import { AddHabitModal } from "@/components/habits/AddHabitModal";
import { Confetti } from "@/components/ui/Confetti";

export default function Dashboard() {
  const router = useRouter();
  const userName = useSettingsStore((s) => s.userName);
  const showToast = useToastStore((s) => s.showToast);

  const {
    habits,
    today,
    completedTodayCount,
    totalHabits,
    completionRate,
    maxStreak,
    toggleHabitCompletion,
    addHabit,
    updateHabit,
    deleteHabit,
  } = useHabits();

  const [modalVisible, setModalVisible] = useState(false);
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleToggle = (id: string) => {
    const habit = habits.find((h) => h.id === id);
    const wasCompleted = habit?.completedDates?.includes(today);

    toggleHabitCompletion(id);

    if (!wasCompleted) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
      showToast({
        title: "Habit Checked In! 🔥",
        description: `Great job completing ${habit?.title}!`,
        variant: "success",
      });
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#0f172a" }}>
      <ScrollView contentContainerStyle={{ padding: 20, flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        {/* Header Navigation Component */}
        <DashboardHeader
          userName={userName}
          onNavigateAnalytics={() => router.push("/analytics")}
          onNavigateSettings={() => router.push("/settings")}
        />

        {/* Overview Stats Cards Component */}
        <StatsOverview
          completionRate={completionRate}
          completedTodayCount={completedTodayCount}
          totalHabits={totalHabits}
          maxStreak={maxStreak}
        />

        {/* Section Header */}
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
          <Text style={{ color: "#ffffff", fontWeight: "800", fontSize: 18 }}>Today&apos;s Habits</Text>
          <Pressable
            onPress={() => {
              setEditingHabit(null);
              setModalVisible(true);
            }}
            style={{ flexDirection: "row", alignItems: "center", backgroundColor: "#4f46e5", paddingHorizontal: 14, paddingVertical: 8, borderRadius: 16 }}
          >
            <Plus size={16} color="#ffffff" style={{ marginRight: 4 }} />
            <Text style={{ color: "#ffffff", fontWeight: "700", fontSize: 12 }}>Add Habit</Text>
          </Pressable>
        </View>

        {/* Habits List */}
        {habits.length === 0 ? (
          <View style={{ backgroundColor: "rgba(30, 41, 59, 0.6)", borderWidth: 1, borderColor: "rgba(51, 65, 85, 0.4)", padding: 32, borderRadius: 24, alignItems: "center", justifyContent: "center", marginVertical: 16 }}>
            <Sparkles size={40} color="#6366f1" style={{ marginBottom: 12 }} />
            <Text style={{ color: "#ffffff", fontWeight: "700", fontSize: 16, marginBottom: 4 }}>No habits created yet</Text>
            <Text style={{ color: "#94a3b8", fontSize: 12, textAlign: "center", marginBottom: 16 }}>
              Tap the button below to set up your daily habit routine!
            </Text>
            <Pressable
              onPress={() => {
                setEditingHabit(null);
                setModalVisible(true);
              }}
              style={{ backgroundColor: "#4f46e5", paddingHorizontal: 20, paddingVertical: 12, borderRadius: 16 }}
            >
              <Text style={{ color: "#ffffff", fontWeight: "700", fontSize: 14 }}>Create First Habit</Text>
            </Pressable>
          </View>
        ) : (
          habits.map((habit) => (
            <HabitCard
              key={habit.id}
              habit={habit}
              onToggle={handleToggle}
              onEdit={(h) => {
                setEditingHabit(h);
                setModalVisible(true);
              }}
            />
          ))
        )}
      </ScrollView>

      {/* Add / Edit Modal */}
      <AddHabitModal
        visible={modalVisible}
        editingHabit={editingHabit}
        onClose={() => setModalVisible(false)}
        onSave={(data) => {
          if (editingHabit) {
            updateHabit(editingHabit.id, data);
            showToast({ title: "Habit Updated", variant: "success" });
          } else {
            addHabit(data);
            showToast({ title: "Habit Created ✨", variant: "success" });
          }
        }}
        onDelete={(id) => {
          deleteHabit(id);
          showToast({ title: "Habit Removed", variant: "info" });
        }}
      />

      {showConfetti && <Confetti />}
    </SafeAreaView>
  );
}
