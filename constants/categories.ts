export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  bgLight: string;
}

export const CATEGORIES: Category[] = [
  { id: "health", name: "Health & Fitness", icon: "Activity", color: "#10b981", bgLight: "#ecfdf5" },
  { id: "mindset", name: "Mindfulness", icon: "Brain", color: "#8b5cf6", bgLight: "#f5f3ff" },
  { id: "productivity", name: "Productivity", icon: "Zap", color: "#3b82f6", bgLight: "#eff6ff" },
  { id: "learning", name: "Learning", icon: "BookOpen", color: "#f59e0b", bgLight: "#fffbeb" },
  { id: "finance", name: "Finance", icon: "DollarSign", color: "#06b6d4", bgLight: "#ecfeff" },
  { id: "lifestyle", name: "Lifestyle", icon: "Heart", color: "#ec4899", bgLight: "#fdf2f8" },
];

export const HABIT_COLORS = [
  "#6366f1", // Indigo
  "#3b82f6", // Blue
  "#10b981", // Emerald
  "#8b5cf6", // Purple
  "#ec4899", // Pink
  "#f59e0b", // Amber
  "#06b6d4", // Cyan
  "#ef4444", // Red
];

export const AVAILABLE_ICONS = [
  "Flame", "CheckCircle", "Target", "Dumbbell", "BookOpen",
  "Brain", "Coffee", "Smile", "Zap", "Sun",
  "Moon", "Droplet", "Heart", "Sparkles", "Award"
];
