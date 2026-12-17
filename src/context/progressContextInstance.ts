import { createContext } from "react";
import type {
  CravingLevel,
  DailyCheckIn,
  GoalDuration,
  MoodLevel,
  UserProgress,
} from "../types/tracker";

export interface CheckInInput {
  stayedSugarFree: boolean;
  mood: MoodLevel;
  craving: CravingLevel;
  note?: string;
}

export interface ProgressContextValue {
  progress: UserProgress;
  storageError: string | null;
  todaysCheckIn: DailyCheckIn | null;
  hasCheckedInToday: boolean;
  currentStreakDays: number;
  effectiveBestStreak: number;
  showToast: (message: string, icon?: string) => void;
  startGoal: (
    targetDays: GoalDuration,
    profileName?: string,
    startTomorrow?: boolean,
  ) => boolean;
  submitCheckIn: (input: CheckInInput) => boolean;
  updateGoalDuration: (newTargetDays: number) => boolean;
  breakActiveGoal: () => boolean;
  updateProfileName: (name: string) => boolean;
  resetProgress: () => boolean;
  clearStorageError: () => void;
}

export const ProgressContext = createContext<ProgressContextValue | undefined>(
  undefined,
);