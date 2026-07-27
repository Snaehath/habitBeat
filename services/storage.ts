import AsyncStorage from "@react-native-async-storage/async-storage";
import { createMMKV } from "react-native-mmkv";
import { Platform } from "react-native";

let storageInstance: any = null;

try {
  if (Platform.OS !== "web") {
    storageInstance = createMMKV({
      id: "habit-beat-storage",
    });
  }
} catch (e) {
  console.warn("MMKV not available in Expo Go / environment, falling back to AsyncStorage:", e);
}

export const mmkvStorage = {
  setItem: (name: string, value: string) => {
    if (storageInstance) {
      storageInstance.set(name, value);
      return Promise.resolve();
    }
    return AsyncStorage.setItem(name, value);
  },
  getItem: async (name: string) => {
    if (storageInstance) {
      const value = storageInstance.getString(name);
      return value ?? null;
    }
    return AsyncStorage.getItem(name);
  },
  removeItem: (name: string) => {
    if (storageInstance) {
      storageInstance.remove(name);
      return Promise.resolve();
    }
    return AsyncStorage.removeItem(name);
  },
};
