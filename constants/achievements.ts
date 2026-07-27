import { Achievement } from "@/types/habit";

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: "first_step",
    title: "First Step",
    description: "Complete your very first habit",
    icon: "Sparkles",
    isUnlocked: false,
    progress: 0,
  },
  {
    id: "streak_7",
    title: "On Fire!",
    description: "Maintain a 7-day habit streak",
    icon: "Flame",
    isUnlocked: false,
    progress: 0,
  },
  {
    id: "streak_30",
    title: "Unstoppable",
    description: "Reach a 30-day habit streak",
    icon: "Award",
    isUnlocked: false,
    progress: 0,
  },
];
