import React from "react";
import { View, Text, Pressable } from "react-native";
import { BarChart3, Settings } from "lucide-react-native";

interface DashboardHeaderProps {
  userName: string;
  onNavigateAnalytics: () => void;
  onNavigateSettings: () => void;
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  userName,
  onNavigateAnalytics,
  onNavigateSettings,
}) => {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
      <View>
        <Text style={{ color: "#94a3b8", fontSize: 12, fontWeight: "700", letterSpacing: 1, textTransform: "uppercase", marginBottom: 4 }}>
          WELCOME BACK
        </Text>
        <Text style={{ color: "#ffffff", fontSize: 24, fontWeight: "800" }}>
          Hello, {userName} 👋
        </Text>
      </View>

      <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
        <Pressable
          onPress={onNavigateAnalytics}
          style={{ width: 40, height: 40, borderRadius: 16, backgroundColor: "#1e293b", borderWidth: 1, borderColor: "#334155", alignItems: "center", justifyContent: "center" }}
        >
          <BarChart3 size={20} color="#818cf8" />
        </Pressable>
        <Pressable
          onPress={onNavigateSettings}
          style={{ width: 40, height: 40, borderRadius: 16, backgroundColor: "#1e293b", borderWidth: 1, borderColor: "#334155", alignItems: "center", justifyContent: "center" }}
        >
          <Settings size={20} color="#94a3b8" />
        </Pressable>
      </View>
    </View>
  );
};
