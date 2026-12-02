export type GoalDuration = 7 | 30 | 90 | number;

export type GoalStatus = "active" | "completed" | "ended";

export type MoodLevel = "great" | "good" | "okay" | "tough";

export type CravingLevel = "none" | "mild" | "moderate" | "strong";

export interface SugarFreeGoal {
  id: string;
  targetDays: GoalDuration;
  startDate: string; // Full ISO timestamp for accurate 24h cycle tracking
  endDate: string;   // Full ISO timestamp (target end or actual end)
  status: GoalStatus;
  completedAt?: string;
}

export interface DailyCheckIn {
  id: string;
  date: string; // YYYY-MM-DD (local calendar day, max one check-in per day)
  goalId: string;
  stayedSugarFree: boolean;
  mood: MoodLevel;
  craving: CravingLevel;
  note?: string;
  xpEarned: number;
  createdAt: string; // ISO timestamp
}

export interface StreakRecord {
  goalId: string;
  days: number;
  startDate: string;
  endDate: string;
  isCompleted: boolean;
}

export interface UserProgress {
  profileName: string;
  activeGoal: SugarFreeGoal | null;
  pastGoals: SugarFreeGoal[];
  checkIns: DailyCheckIn[];
  totalXp: number;
  bestStreak: number;
}

export interface StorageResult<T> {
  success: boolean;
  data: T;
  error?: string;
}