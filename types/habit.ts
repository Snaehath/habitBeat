export type HabitFrequency = "daily" | "weekly";

export interface Habit {
  id: string;
  title: string;
  description?: string;
  icon: string;
  color: string;
  category: string;
  frequency: HabitFrequency;
  target: number;
  completedToday: number;
  currentStreak: number;
  longestStreak: number;
  reminderIntervalHours: number; // e.g. every 2 hours, 4 hours, 6 hours until completed
  notificationId?: string;
  createdAt: string;
  updatedAt: string;
  completedDates: string[];
}

export interface HabitLog {
  id: string;
  habitId: string;
  date: string;
  count: number;
  timestamp: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: string;
  isUnlocked: boolean;
  progress: number;
}

export interface UserSettings {
  userName: string;
  hapticsEnabled: boolean;
  notificationsEnabled: boolean;
  defaultReminderTime: string;
  themeMode: "dark" | "light" | "system";
}
