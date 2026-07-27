import React, { useState, useEffect } from "react";
import {
  Modal,
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { X, Clock, Trash2 } from "lucide-react-native";
import { Habit } from "@/types/habit";

interface AddHabitModalProps {
  visible: boolean;
  onClose: () => void;
  onSave: (habit: any) => void;
  onDelete?: (id: string) => void;
  editingHabit?: Habit | null;
}

const INTERVAL_OPTIONS = [
  { label: "Every 2 Hours", value: 2 },
  { label: "Every 4 Hours", value: 4 },
  { label: "Every 6 Hours", value: 6 },
  { label: "Every 12 Hours", value: 12 },
];

export const AddHabitModal: React.FC<AddHabitModalProps> = ({
  visible,
  onClose,
  onSave,
  onDelete,
  editingHabit,
}) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [reminderIntervalHours, setReminderIntervalHours] = useState(2);

  useEffect(() => {
    if (editingHabit) {
      setTitle(editingHabit.title || "");
      setDescription(editingHabit.description || "");
      setReminderIntervalHours(editingHabit.reminderIntervalHours || 2);
    } else {
      setTitle("");
      setDescription("");
      setReminderIntervalHours(2);
    }
  }, [editingHabit, visible]);

  const handleSubmit = () => {
    if (!title || !title.trim()) return;
    onSave({
      title: title.trim(),
      description: description.trim(),
      category: "general",
      icon: "Target",
      frequency: "daily",
      target: 1,
      reminderIntervalHours,
    });
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1, justifyContent: "flex-end", backgroundColor: "rgba(0,0,0,0.7)" }}
      >
        <View style={{ backgroundColor: "#0f172a", borderTopWidth: 1, borderTopColor: "#1e293b", borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, maxHeight: "85%" }}>
          <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
            <Text style={{ color: "#ffffff", fontWeight: "800", fontSize: 20 }}>
              {editingHabit ? "Edit Habit" : "Create New Habit"}
            </Text>
            <Pressable onPress={onClose} style={{ padding: 8, backgroundColor: "#1e293b", borderRadius: 999 }}>
              <X size={20} color="#94a3b8" />
            </Pressable>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            {/* Title */}
            <Text style={{ color: "#94a3b8", fontWeight: "700", fontSize: 12, marginBottom: 8, letterSpacing: 1, textTransform: "uppercase" }}>
              HABIT TITLE
            </Text>
            <TextInput
              value={title}
              onChangeText={setTitle}
              placeholder="e.g. Read 15 pages"
              placeholderTextColor="#64748b"
              style={{ backgroundColor: "#1e293b", color: "#ffffff", fontWeight: "700", padding: 16, borderRadius: 16, marginBottom: 16, borderWidth: 1, borderColor: "#334155" }}
            />

            {/* Description */}
            <Text style={{ color: "#94a3b8", fontWeight: "700", fontSize: 12, marginBottom: 8, letterSpacing: 1, textTransform: "uppercase" }}>
              DESCRIPTION (OPTIONAL)
            </Text>
            <TextInput
              value={description}
              onChangeText={setDescription}
              placeholder="e.g. Non-fiction book before sleeping"
              placeholderTextColor="#64748b"
              style={{ backgroundColor: "#1e293b", color: "#ffffff", padding: 16, borderRadius: 16, marginBottom: 16, borderWidth: 1, borderColor: "#334155" }}
            />

            {/* Nudge Interval */}
            <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 8 }}>
              <Clock size={16} color="#818cf8" style={{ marginRight: 6 }} />
              <Text style={{ color: "#94a3b8", fontWeight: "700", fontSize: 12, letterSpacing: 1, textTransform: "uppercase" }}>
                REMINDER INTERVAL (NUDGE UNTIL DONE)
              </Text>
            </View>
            <Text style={{ color: "#64748b", fontSize: 11, marginBottom: 12 }}>
              Nudges repeat periodically until you check in today!
            </Text>

            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 24 }}>
              {INTERVAL_OPTIONS.map((opt) => (
                <Pressable
                  key={opt.value}
                  onPress={() => setReminderIntervalHours(opt.value)}
                  style={{
                    paddingHorizontal: 14,
                    paddingVertical: 10,
                    borderRadius: 14,
                    borderWidth: 1,
                    backgroundColor: reminderIntervalHours === opt.value ? "rgba(99, 102, 241, 0.2)" : "#1e293b",
                    borderColor: reminderIntervalHours === opt.value ? "#6366f1" : "#334155",
                  }}
                >
                  <Text style={{ fontWeight: "700", fontSize: 12, color: reminderIntervalHours === opt.value ? "#a5b4fc" : "#94a3b8" }}>
                    {opt.label}
                  </Text>
                </Pressable>
              ))}
            </View>

            {/* Action Buttons */}
            <View style={{ flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 12 }}>
              {editingHabit && onDelete && (
                <Pressable
                  onPress={() => {
                    onDelete(editingHabit.id);
                    onClose();
                  }}
                  style={{ backgroundColor: "rgba(239, 68, 68, 0.2)", padding: 16, borderRadius: 16, borderWidth: 1, borderColor: "rgba(239, 68, 68, 0.4)", alignItems: "center", justifyContent: "center" }}
                >
                  <Trash2 size={20} color="#ef4444" />
                </Pressable>
              )}
              <Pressable
                onPress={handleSubmit}
                style={{ backgroundColor: "#4f46e5", padding: 16, borderRadius: 16, flex: 1, alignItems: "center", justifyContent: "center" }}
              >
                <Text style={{ color: "#ffffff", fontWeight: "900", fontSize: 16 }}>
                  {editingHabit ? "Save Changes" : "Create Habit"}
                </Text>
              </Pressable>
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};
