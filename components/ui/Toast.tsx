import React, { useEffect } from "react";
import { View, Text, Pressable, Animated } from "react-native";
import { useToastStore, ToastMessage } from "@/store/toastStore";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react-native";

const ToastItem = ({ toast }: { toast: ToastMessage }) => {
  const removeToast = useToastStore((s) => s.removeToast);
  const opacity = React.useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: 1,
      duration: 250,
      useNativeDriver: true,
    }).start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getIcon = () => {
    switch (toast.variant) {
      case "success":
        return <CheckCircle2 size={20} color="#10b981" />;
      case "error":
        return <AlertCircle size={20} color="#ef4444" />;
      default:
        return <Info size={20} color="#818cf8" />;
    }
  };

  return (
    <Animated.View
      style={{
        opacity,
        backgroundColor: "#1e293b",
        borderWidth: 1,
        borderColor: "rgba(51, 65, 85, 0.8)",
        borderRadius: 20,
        padding: 16,
        marginBottom: 8,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 10,
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center", flex: 1, marginRight: 12 }}>
        {getIcon()}
        <View style={{ marginLeft: 12, flex: 1 }}>
          <Text style={{ color: "#ffffff", fontWeight: "700", fontSize: 14 }}>{toast.title}</Text>
          {toast.description ? (
            <Text style={{ color: "#94a3b8", fontSize: 12, marginTop: 2 }}>{toast.description}</Text>
          ) : null}
        </View>
      </View>

      <View style={{ flexDirection: "row", alignItems: "center" }}>
        {toast.action && (
          <Pressable
            onPress={() => {
              toast.action?.onPress();
              removeToast(toast.id);
            }}
            style={{ backgroundColor: "rgba(99, 102, 241, 0.2)", paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10, marginRight: 8 }}
          >
            <Text style={{ color: "#a5b4fc", fontWeight: "700", fontSize: 12 }}>{toast.action.label}</Text>
          </Pressable>
        )}
        <Pressable onPress={() => removeToast(toast.id)} hitSlop={8}>
          <X size={18} color="#94a3b8" />
        </Pressable>
      </View>
    </Animated.View>
  );
};

export const Toast = () => {
  const toasts = useToastStore((s) => s.toasts);

  if (toasts.length === 0) return null;

  return (
    <View
      pointerEvents="box-none"
      style={{
        position: "absolute",
        top: 50,
        left: 20,
        right: 20,
        zIndex: 9999,
      }}
    >
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} />
      ))}
    </View>
  );
};
