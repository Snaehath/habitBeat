import React from "react";
import { View, Text } from "react-native";
import { Sparkles, Flame } from "lucide-react-native";

interface StatsOverviewProps {
  completionRate: number;
  completedTodayCount: number;
  totalHabits: number;
  maxStreak: number;
}

export const StatsOverview: React.FC<StatsOverviewProps> = ({
  completionRate,
  completedTodayCount,
  totalHabits,
  maxStreak,
}) => {
  return (
    <View style={{ flexDirection: "row", gap: 10, marginBottom: 16 }}>
      <View style={{ flex: 1, backgroundColor: "rgba(99, 102, 241, 0.2)", borderWidth: 1, borderColor: "rgba(99, 102, 241, 0.4)", paddingVertical: 12, paddingHorizontal: 14, borderRadius: 20 }}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
          <Text style={{ color: "#a5b4fc", fontWeight: "700", fontSize: 11 }}>TODAY&apos;S PROGRESS</Text>
          <Sparkles size={14} color="#818cf8" />
        </View>
        <Text style={{ color: "#ffffff", fontWeight: "900", fontSize: 20, marginBottom: 1 }}>{completionRate}%</Text>
        <Text style={{ color: "rgba(199, 210, 254, 0.6)", fontSize: 11, fontWeight: "600" }}>
          {completedTodayCount} of {totalHabits} completed
        </Text>
      </View>

      <View style={{ flex: 1, backgroundColor: "rgba(245, 158, 11, 0.1)", borderWidth: 1, borderColor: "rgba(245, 158, 11, 0.3)", paddingVertical: 12, paddingHorizontal: 14, borderRadius: 20 }}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
          <Text style={{ color: "#fbbf24", fontWeight: "700", fontSize: 11 }}>BEST STREAK</Text>
          <Flame size={14} color="#f59e0b" />
        </View>
        <Text style={{ color: "#ffffff", fontWeight: "900", fontSize: 20, marginBottom: 1 }}>{maxStreak} Days</Text>
        <Text style={{ color: "rgba(253, 230, 138, 0.6)", fontSize: 11, fontWeight: "600" }}>Keep the flame alive!</Text>
      </View>
    </View>
  );
};
