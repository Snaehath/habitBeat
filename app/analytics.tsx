import React from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { ArrowLeft, Award, Flame, CheckCircle2, Lock } from "lucide-react-native";
import { useHabitStore } from "@/store/habitStore";
import { CalendarHeatmap } from "@/components/CalendarHeatmap";

export default function AnalyticsScreen() {
  const router = useRouter();
  const habits = useHabitStore((s) => s.habits) || [];
  const achievements = useHabitStore((s) => s.achievements) || [];
  const logs = useHabitStore((s) => s.logs) || [];

  const allCompletedDates = Array.from(
    new Set((habits || []).flatMap((h) => h.completedDates || []))
  );

  const totalCompletions = logs.length;
  const maxStreakAcrossHabits = Math.max(0, ...(habits || []).map((h) => h.longestStreak || 0));

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#0f172a" }}>
      <ScrollView contentContainerStyle={{ padding: 20, flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        {/* Simplified Header */}
        <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 20 }}>
          <Pressable
            onPress={() => router.back()}
            style={{ width: 40, height: 40, borderRadius: 16, backgroundColor: "#1e293b", borderWidth: 1, borderColor: "#334155", alignItems: "center", justifyContent: "center", marginRight: 12 }}
          >
            <ArrowLeft size={20} color="#94a3b8" />
          </Pressable>
          <View>
            <Text style={{ color: "#ffffff", fontWeight: "800", fontSize: 20 }}>Analytics</Text>
            <Text style={{ color: "#94a3b8", fontSize: 12 }}>Your habit progress</Text>
          </View>
        </View>

        {/* Compact Stats Grid */}
        <View style={{ flexDirection: "row", gap: 10, marginBottom: 16 }}>
          <View style={{ flex: 1, backgroundColor: "#1e293b", borderWidth: 1, borderColor: "rgba(51, 65, 85, 0.6)", paddingVertical: 12, paddingHorizontal: 14, borderRadius: 20 }}>
            <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
              <Text style={{ color: "#94a3b8", fontWeight: "700", fontSize: 11, letterSpacing: 0.5 }}>TOTAL CHECK-INS</Text>
              <CheckCircle2 size={14} color="#10b981" />
            </View>
            <Text style={{ color: "#ffffff", fontWeight: "900", fontSize: 20, marginBottom: 1 }}>{totalCompletions}</Text>
            <Text style={{ color: "rgba(148, 163, 184, 0.6)", fontSize: 11, fontWeight: "600" }}>Total completed</Text>
          </View>

          <View style={{ flex: 1, backgroundColor: "#1e293b", borderWidth: 1, borderColor: "rgba(51, 65, 85, 0.6)", paddingVertical: 12, paddingHorizontal: 14, borderRadius: 20 }}>
            <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
              <Text style={{ color: "#fbbf24", fontWeight: "700", fontSize: 11, letterSpacing: 0.5 }}>LONGEST STREAK</Text>
              <Flame size={14} color="#f59e0b" />
            </View>
            <Text style={{ color: "#ffffff", fontWeight: "900", fontSize: 20, marginBottom: 1 }}>{maxStreakAcrossHabits} Days</Text>
            <Text style={{ color: "rgba(253, 230, 138, 0.6)", fontSize: 11, fontWeight: "600" }}>Personal best</Text>
          </View>
        </View>

        {/* Heatmap Grid */}
        <CalendarHeatmap completedDates={allCompletedDates} />

        {/* Badges Section */}
        <Text style={{ color: "#ffffff", fontWeight: "800", fontSize: 18, marginBottom: 12 }}>Achievements</Text>
        <View style={{ gap: 8, marginBottom: 32 }}>
          {achievements.map((ach) => (
            <View
              key={ach.id}
              style={{
                paddingVertical: 12,
                paddingHorizontal: 14,
                borderRadius: 20,
                borderWidth: 1,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                backgroundColor: ach.isUnlocked ? "rgba(99, 102, 241, 0.15)" : "#1e293b",
                borderColor: ach.isUnlocked ? "rgba(99, 102, 241, 0.4)" : "rgba(51, 65, 85, 0.6)",
                opacity: ach.isUnlocked ? 1 : 0.7,
              }}
            >
              <View style={{ flexDirection: "row", alignItems: "center", flex: 1, marginRight: 10 }}>
                <View
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 14,
                    alignItems: "center",
                    justifyContent: "center",
                    marginRight: 12,
                    backgroundColor: ach.isUnlocked ? "#4f46e5" : "#334155",
                  }}
                >
                  {ach.isUnlocked ? <Award size={20} color="#ffffff" /> : <Lock size={18} color="#94a3b8" />}
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: "#ffffff", fontWeight: "700", fontSize: 15, marginBottom: 1 }}>{ach.title}</Text>
                  <Text style={{ color: "#94a3b8", fontSize: 11 }}>{ach.description}</Text>
                </View>
              </View>

              <View style={{ alignItems: "flex-end" }}>
                <Text
                  style={{
                    fontWeight: "700",
                    fontSize: 11,
                    paddingHorizontal: 8,
                    paddingVertical: 3,
                    borderRadius: 999,
                    backgroundColor: ach.isUnlocked ? "rgba(99, 102, 241, 0.2)" : "#334155",
                    color: ach.isUnlocked ? "#a5b4fc" : "#94a3b8",
                  }}
                >
                  {ach.isUnlocked ? "Unlocked" : "Locked"}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
