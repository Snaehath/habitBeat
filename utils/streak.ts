import { getTodayDateString } from "./date";

// current streak calculator
export function calculateCurrentStreak(completedDates: string[]): number {
  if (!completedDates || completedDates.length === 0) return 0;
  
  const sorted = Array.from(new Set(completedDates)).sort().reverse();
  const today = getTodayDateString();
  
  const todayDate = new Date(today);
  const yesterdayDate = new Date(todayDate);
  yesterdayDate.setDate(todayDate.getDate() - 1);
  const yesterday = yesterdayDate.toISOString().split("T")[0];

  // check streak continuity
  const latest = sorted[0];
  if (latest !== today && latest !== yesterday) {
    return 0;
  }

  let streak = 0;
  let checkDate = new Date(latest === today ? todayDate : yesterdayDate);

  while (true) {
    const checkStr = checkDate.toISOString().split("T")[0];
    if (sorted.includes(checkStr)) {
      streak++;
      checkDate.setDate(checkDate.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
}
