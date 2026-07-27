import React from "react";
import { View, Text } from "react-native";
import { getPastNDays } from "@/utils/date";

interface CalendarHeatmapProps {
  completedDates: string[];
}

export const CalendarHeatmap: React.FC<CalendarHeatmapProps> = ({ completedDates }) => {
  // Dynamically calculate days in the current month (28, 29, 30, or 31)
  const now = new Date();
  const daysInCurrentMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const pastDays = getPastNDays(daysInCurrentMonth);

  return (
    <View style={{ backgroundColor: "#1e293b", borderWidth: 1, borderColor: "rgba(51, 65, 85, 0.6)", padding: 20, borderRadius: 24, marginBottom: 24 }}>
      <Text style={{ color: "#ffffff", fontWeight: "800", fontSize: 16, marginBottom: 2 }}>Consistency Grid</Text>
      <Text style={{ color: "#94a3b8", fontSize: 12, marginBottom: 16 }}>
        Current month ({daysInCurrentMonth} days) activity heatmap
      </Text>

      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10, justifyContent: "space-between" }}>
        {pastDays.map((dateStr) => {
          const isDone = completedDates.includes(dateStr);
          return (
            <View
              key={dateStr}
              style={{
                width: 38,
                height: 38,
                borderRadius: 10,
                borderWidth: 1,
                backgroundColor: isDone ? "#f59e0b" : "#0f172a",
                borderColor: isDone ? "#fbbf24" : "rgba(51, 65, 85, 0.4)",
              }}
            />
          );
        })}
      </View>
    </View>
  );
};
