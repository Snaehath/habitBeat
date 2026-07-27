import React, { useState } from "react";
import { View, Text, ScrollView, Pressable, Switch, Alert, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { ArrowLeft, Bell, Smartphone, Trash2, Info, User, CheckCircle2, Edit2, Check } from "lucide-react-native";
import { useSettingsStore } from "@/store/settingsStore";
import { useHabitStore } from "@/store/habitStore";
import { useToastStore } from "@/store/toastStore";

export default function SettingsScreen() {
  const router = useRouter();
  const userName = useSettingsStore((s) => s.userName) || "User";
  const setUserName = useSettingsStore((s) => s.setUserName);
  const hapticsEnabled = useSettingsStore((s) => s.hapticsEnabled);
  const setHapticsEnabled = useSettingsStore((s) => s.setHapticsEnabled);
  const resetAllData = useHabitStore((s) => s.resetAllData);
  const showToast = useToastStore((s) => s.showToast);

  const [isEditingName, setIsEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(userName);

  const handleSaveName = () => {
    if (nameInput.trim()) {
      setUserName(nameInput.trim());
      showToast({ title: "Name Updated", description: `Hello, ${nameInput.trim()}!`, variant: "success" });
    }
    setIsEditingName(false);
  };

  const handleResetData = () => {
    Alert.alert(
      "Delete All Data?",
      "This will permanently erase all habits, streaks, check-in history, and achievements. This cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Erase Everything",
          style: "destructive",
          onPress: () => {
            resetAllData();
            showToast({
              title: "Data Reset Complete",
              description: "All habit data cleared.",
              variant: "error",
            });
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#0f172a" }}>
      <ScrollView contentContainerStyle={{ padding: 20, flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 20 }}>
          <Pressable
            onPress={() => router.back()}
            style={{ width: 40, height: 40, borderRadius: 16, backgroundColor: "#1e293b", borderWidth: 1, borderColor: "#334155", alignItems: "center", justifyContent: "center", marginRight: 12 }}
          >
            <ArrowLeft size={20} color="#94a3b8" />
          </Pressable>
          <View>
            <Text style={{ color: "#ffffff", fontWeight: "800", fontSize: 20 }}>Settings & Preferences</Text>
            <Text style={{ color: "#94a3b8", fontSize: 12 }}>Manage app options & storage</Text>
          </View>
        </View>

        {/* Editable User Card */}
        <View style={{ backgroundColor: "#1e293b", borderWidth: 1, borderColor: "rgba(51, 65, 85, 0.6)", paddingVertical: 12, paddingHorizontal: 14, borderRadius: 20, marginBottom: 20, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <View style={{ flexDirection: "row", alignItems: "center", flex: 1, marginRight: 10 }}>
            <View style={{ width: 40, height: 40, borderRadius: 14, backgroundColor: "#4f46e5", alignItems: "center", justifyContent: "center", marginRight: 12 }}>
              <User size={20} color="#ffffff" />
            </View>
            <View style={{ flex: 1 }}>
              {isEditingName ? (
                <TextInput
                  value={nameInput}
                  onChangeText={setNameInput}
                  autoFocus
                  onSubmitEditing={handleSaveName}
                  style={{ color: "#ffffff", fontWeight: "800", fontSize: 16, backgroundColor: "#0f172a", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10, borderWidth: 1, borderColor: "#4f46e5" }}
                />
              ) : (
                <>
                  <Text style={{ color: "#ffffff", fontWeight: "800", fontSize: 16 }}>{userName}</Text>
                  <Text style={{ color: "#94a3b8", fontSize: 11 }}>Tap edit to change name</Text>
                </>
              )}
            </View>
          </View>

          <Pressable
            onPress={() => {
              if (isEditingName) {
                handleSaveName();
              } else {
                setNameInput(userName);
                setIsEditingName(true);
              }
            }}
            style={{ width: 34, height: 34, borderRadius: 10, backgroundColor: isEditingName ? "#4f46e5" : "#334155", alignItems: "center", justifyContent: "center" }}
          >
            {isEditingName ? <Check size={16} color="#ffffff" /> : <Edit2 size={15} color="#94a3b8" />}
          </Pressable>
        </View>

        {/* Options */}
        <Text style={{ color: "#94a3b8", fontWeight: "700", fontSize: 11, marginBottom: 8, letterSpacing: 1, textTransform: "uppercase" }}>
          PREFERENCES
        </Text>

        <View style={{ backgroundColor: "#1e293b", borderWidth: 1, borderColor: "rgba(51, 65, 85, 0.6)", borderRadius: 20, paddingVertical: 12, paddingHorizontal: 14, marginBottom: 20, gap: 12 }}>
          {/* Always-Active Reminders Indicator */}
          <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
            <View style={{ flexDirection: "row", alignItems: "center", flex: 1, marginRight: 10 }}>
              <Bell size={18} color="#818cf8" style={{ marginRight: 10 }} />
              <View style={{ flex: 1 }}>
                <Text style={{ color: "#ffffff", fontWeight: "700", fontSize: 14 }}>Daily Reminders</Text>
                <Text style={{ color: "#94a3b8", fontSize: 11 }}>Always active for all habits</Text>
              </View>
            </View>
            <View style={{ flexDirection: "row", alignItems: "center", backgroundColor: "rgba(16, 185, 129, 0.15)", paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10 }}>
              <CheckCircle2 size={13} color="#10b981" style={{ marginRight: 4 }} />
              <Text style={{ color: "#34d399", fontWeight: "700", fontSize: 11 }}>Active</Text>
            </View>
          </View>

          <View style={{ height: 1, backgroundColor: "rgba(51, 65, 85, 0.4)" }} />

          {/* Haptic Feedback Toggle */}
          <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
            <View style={{ flexDirection: "row", alignItems: "center", flex: 1, marginRight: 10 }}>
              <Smartphone size={18} color="#10b981" style={{ marginRight: 10 }} />
              <View style={{ flex: 1 }}>
                <Text style={{ color: "#ffffff", fontWeight: "700", fontSize: 14 }}>Haptic Feedback</Text>
                <Text style={{ color: "#94a3b8", fontSize: 11 }}>Vibrate on completions & actions</Text>
              </View>
            </View>
            <Switch
              value={hapticsEnabled}
              onValueChange={setHapticsEnabled}
              trackColor={{ false: "#334155", true: "#10b981" }}
              thumbColor="#ffffff"
              style={{ transform: [{ scaleX: 0.85 }, { scaleY: 0.85 }] }}
            />
          </View>
        </View>

        {/* Data & Privacy */}
        <Text style={{ color: "#94a3b8", fontWeight: "700", fontSize: 11, marginBottom: 8, letterSpacing: 1, textTransform: "uppercase" }}>
          DATA MANAGEMENT
        </Text>

        <Pressable
          onPress={handleResetData}
          style={{ backgroundColor: "rgba(239, 68, 68, 0.1)", borderWidth: 1, borderColor: "rgba(239, 68, 68, 0.3)", paddingVertical: 12, paddingHorizontal: 14, borderRadius: 20, marginBottom: 20, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}
        >
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Trash2 size={18} color="#ef4444" style={{ marginRight: 10 }} />
            <View>
              <Text style={{ color: "#f87171", fontWeight: "700", fontSize: 14 }}>Clear All Data</Text>
              <Text style={{ color: "rgba(252, 165, 165, 0.6)", fontSize: 11 }}>Erase offline storage</Text>
            </View>
          </View>
        </Pressable>

        {/* About Application */}
        <View style={{ backgroundColor: "rgba(30, 41, 59, 0.4)", borderWidth: 1, borderColor: "rgba(51, 65, 85, 0.3)", padding: 16, borderRadius: 20, marginBottom: 24, alignItems: "center" }}>
          <Info size={20} color="#64748b" style={{ marginBottom: 6 }} />
          <Text style={{ color: "#ffffff", fontWeight: "700", fontSize: 14, marginBottom: 2 }}>habitBeat v1.0.0</Text>
          <Text style={{ color: "#64748b", fontSize: 11, textAlign: "center" }}>
            Offline-first habit tracking built with React Native, Expo, Zustand & MMKV storage.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
