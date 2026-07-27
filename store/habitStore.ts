import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { mmkvStorage } from "@/services/storage";
import { Habit, HabitLog, Achievement } from "@/types/habit";
import { getTodayDateString } from "@/utils/date";
import { calculateCurrentStreak } from "@/utils/streak";
import { INITIAL_ACHIEVEMENTS } from "@/constants/achievements";
import { NotificationService } from "@/services/NotificationService";
import { CATEGORIES } from "@/constants/categories";

interface HabitStore {
  habits: Habit[];
  logs: HabitLog[];
  achievements: Achievement[];
  isLoading: boolean;
  
  // Actions
  addHabit: (habit: Omit<Habit, "id" | "completedToday" | "currentStreak" | "longestStreak" | "createdAt" | "updatedAt" | "completedDates">) => Promise<void>;
  updateHabit: (id: string, updates: Partial<Habit>) => Promise<void>;
  deleteHabit: (id: string) => Promise<void>;
  toggleHabitCompletion: (id: string) => void;
  resetAllData: () => void;
  checkAchievements: () => void;
}

export const useHabitStore = create<HabitStore>()(
  persist(
    (set, get) => ({
      habits: [
        {
          id: "demo-1",
          title: "Morning Meditation",
          description: "10 minutes of deep mindfulness breathing",
          icon: "Brain",
          color: "#8b5cf6",
          category: "mindset",
          frequency: "daily",
          target: 1,
          completedToday: 0,
          currentStreak: 3,
          longestStreak: 5,
          reminderIntervalHours: 2,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          completedDates: [],
        },
        {
          id: "demo-2",
          title: "Daily Workout",
          description: "Push-ups & core training",
          icon: "Dumbbell",
          color: "#10b981",
          category: "health",
          frequency: "daily",
          target: 1,
          completedToday: 1,
          currentStreak: 7,
          longestStreak: 12,
          reminderIntervalHours: 4,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          completedDates: [getTodayDateString()],
        },
        {
          id: "demo-3",
          title: "Drink Water",
          description: "Stay hydrated throughout the day",
          icon: "Droplet",
          color: "#0ea5e9",
          category: "health",
          frequency: "daily",
          target: 1,
          completedToday: 0,
          currentStreak: 4,
          longestStreak: 8,
          reminderIntervalHours: 2,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          completedDates: [],
        },
        {
          id: "demo-4",
          title: "Read 15 Mins",
          description: "Read a chapter of a good book",
          icon: "BookOpen",
          color: "#6366f1",
          category: "learning",
          frequency: "daily",
          target: 1,
          completedToday: 0,
          currentStreak: 2,
          longestStreak: 6,
          reminderIntervalHours: 6,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          completedDates: [],
        },
      ],
      logs: [],
      achievements: INITIAL_ACHIEVEMENTS,
      isLoading: false,

      addHabit: async (habitData) => {
        const id = Date.now().toString();
        const now = new Date().toISOString();

        const catObj = CATEGORIES.find((c) => c.id === habitData.category) || CATEGORIES[0];
        const categoryColor = catObj.color;

        let notifId: string | undefined;
        if (habitData.reminderIntervalHours) {
          notifId = await NotificationService.scheduleIntervalReminder(
            id,
            habitData.title,
            habitData.reminderIntervalHours
          );
        }

        const newHabit: Habit = {
          ...habitData,
          id,
          color: categoryColor,
          completedToday: 0,
          currentStreak: 0,
          longestStreak: 0,
          notificationId: notifId,
          createdAt: now,
          updatedAt: now,
          completedDates: [],
        };

        set((state) => ({ habits: [...state.habits, newHabit] }));
        get().checkAchievements();
      },

      updateHabit: async (id, updates) => {
        const habit = get().habits.find((h) => h.id === id);
        if (!habit) return;

        const catId = updates.category || habit.category;
        const catObj = CATEGORIES.find((c) => c.id === catId) || CATEGORIES[0];
        const categoryColor = catObj.color;

        let notifId = habit.notificationId;
        if (updates.reminderIntervalHours !== undefined) {
          if (notifId) await NotificationService.cancelReminders(notifId);
          if (updates.reminderIntervalHours && updates.reminderIntervalHours > 0) {
            notifId = await NotificationService.scheduleIntervalReminder(
              id,
              updates.title || habit.title,
              updates.reminderIntervalHours
            );
          } else {
            notifId = undefined;
          }
        }

        set((state) => ({
          habits: state.habits.map((h) =>
            h.id === id
              ? {
                  ...h,
                  ...updates,
                  color: categoryColor,
                  notificationId: notifId,
                  updatedAt: new Date().toISOString(),
                }
              : h
          ),
        }));
      },

      deleteHabit: async (id) => {
        const habit = get().habits.find((h) => h.id === id);
        if (habit?.notificationId) {
          await NotificationService.cancelReminders(habit.notificationId);
        }
        set((state) => ({
          habits: state.habits.filter((h) => h.id !== id),
          logs: state.logs.filter((l) => l.habitId !== id),
        }));
      },

      toggleHabitCompletion: (id) => {
        const today = getTodayDateString();
        const now = new Date().toISOString();

        set((state) => {
          const habits = state.habits.map((h) => {
            if (h.id !== id) return h;

            const isCompleted = (h.completedDates || []).includes(today);
            let updatedDates: string[];

            if (isCompleted) {
              updatedDates = h.completedDates.filter((d) => d !== today);
              if (h.reminderIntervalHours) {
                NotificationService.scheduleIntervalReminder(h.id, h.title, h.reminderIntervalHours).then(
                  (notifId) => {
                    set((s) => ({
                      habits: s.habits.map((item) => (item.id === id ? { ...item, notificationId: notifId } : item)),
                    }));
                  }
                );
              }
            } else {
              updatedDates = [...(h.completedDates || []), today];
              if (h.notificationId) {
                NotificationService.cancelReminders(h.notificationId);
              }
            }

            const currentStreak = calculateCurrentStreak(updatedDates);
            const longestStreak = Math.max(h.longestStreak || 0, currentStreak);
            const completedToday = isCompleted ? 0 : 1;

            return {
              ...h,
              completedToday,
              currentStreak,
              longestStreak,
              completedDates: updatedDates,
              updatedAt: now,
            };
          });

          const newLog: HabitLog = {
            id: Date.now().toString(),
            habitId: id,
            date: today,
            count: 1,
            timestamp: now,
          };

          return {
            habits,
            logs: [newLog, ...state.logs],
          };
        });

        get().checkAchievements();
      },

      resetAllData: () => {
        get().habits.forEach((h) => {
          if (h.notificationId) NotificationService.cancelReminders(h.notificationId);
        });
        set({
          habits: [],
          logs: [],
          achievements: INITIAL_ACHIEVEMENTS,
        });
      },

      checkAchievements: () => {
        const { habits, logs, achievements } = get();
        const totalCompletions = logs.length;
        const maxStreak = Math.max(0, ...habits.map((h) => h.currentStreak || 0));

        const updatedAchievements = achievements.slice(0, 3).map((ach) => {
          let progress = ach.progress;
          let isUnlocked = ach.isUnlocked;

          if (ach.id === "first_step") {
            progress = totalCompletions > 0 ? 100 : 0;
            isUnlocked = totalCompletions > 0;
          } else if (ach.id === "streak_7") {
            progress = Math.min(100, Math.round((maxStreak / 7) * 100));
            isUnlocked = maxStreak >= 7;
          } else if (ach.id === "streak_30") {
            progress = Math.min(100, Math.round((maxStreak / 30) * 100));
            isUnlocked = maxStreak >= 30;
          }

          return {
            ...ach,
            progress,
            isUnlocked,
            unlockedAt: isUnlocked && !ach.isUnlocked ? new Date().toISOString() : ach.unlockedAt,
          };
        });

        set({ achievements: updatedAchievements });
      },
    }),
    {
      name: "habit-beat-habit-store",
      storage: createJSONStorage(() => mmkvStorage),
    }
  )
);
