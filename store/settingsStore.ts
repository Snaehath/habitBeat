import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { mmkvStorage } from "@/services/storage";
import { UserSettings } from "@/types/habit";

interface SettingsStore extends UserSettings {
  setUserName: (name: string) => void;
  setHapticsEnabled: (enabled: boolean) => void;
  setNotificationsEnabled: (enabled: boolean) => void;
  setDefaultReminderTime: (time: string) => void;
  setThemeMode: (mode: "dark" | "light" | "system") => void;
}

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      userName: "Alex",
      hapticsEnabled: true,
      notificationsEnabled: true,
      defaultReminderTime: "08:00",
      themeMode: "dark",

      setUserName: (userName) => set({ userName }),
      setHapticsEnabled: (hapticsEnabled) => set({ hapticsEnabled }),
      setNotificationsEnabled: (notificationsEnabled) => set({ notificationsEnabled }),
      setDefaultReminderTime: (defaultReminderTime) => set({ defaultReminderTime }),
      setThemeMode: (themeMode) => set({ themeMode }),
    }),
    {
      name: "habit-beat-settings-store",
      storage: createJSONStorage(() => mmkvStorage),
    }
  )
);
