import { useHabitStore } from "@/store/habitStore";
import { getTodayDateString } from "@/utils/date";

export function useHabits() {
  const habits = useHabitStore((s) => s.habits) || [];
  const toggleHabitCompletion = useHabitStore((s) => s.toggleHabitCompletion);
  const addHabit = useHabitStore((s) => s.addHabit);
  const updateHabit = useHabitStore((s) => s.updateHabit);
  const deleteHabit = useHabitStore((s) => s.deleteHabit);

  const today = getTodayDateString();
  const completedTodayCount = habits.filter((h) => h?.completedDates?.includes(today)).length;
  const totalHabits = habits.length;
  const completionRate = totalHabits > 0 ? Math.round((completedTodayCount / totalHabits) * 100) : 0;
  const maxStreak = Math.max(0, ...habits.map((h) => h.currentStreak || 0));

  return {
    habits,
    today,
    completedTodayCount,
    totalHabits,
    completionRate,
    maxStreak,
    toggleHabitCompletion,
    addHabit,
    updateHabit,
    deleteHabit,
  };
}
