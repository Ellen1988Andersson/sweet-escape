import type {
  UserProgress,
  SugarFreeGoal,
  DailyCheckIn,
  GoalStatus,
  MoodLevel,
  CravingLevel,
} from "../types/tracker";

const GOAL_STATUSES: GoalStatus[] = ["active", "completed", "ended"];

const MOOD_LEVELS: MoodLevel[] = ["great", "good", "okay", "struggling"];

const CRAVING_LEVELS: CravingLevel[] = ["none", "a-little", "a-lot"];

// Checks that a value is a non-null object
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

// Checks that a value is a valid date
function isValidDateTime(value: unknown): value is string {
  return (
    typeof value === "string" &&
    value.trim() !== "" &&
    !Number.isNaN(Date.parse(value))
  );
}

// Checks that a value is a valid YYYY-MM-DD date
function isValidDateKey(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);

  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

// Checks that a value is a non-negative integer
function isNonNegativeInteger(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= 0;
}

// Validates a saved goal
export function isValidGoal(value: unknown): value is SugarFreeGoal {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.id === "string" &&
    value.id.trim() !== "" &&
    typeof value.targetDays === "number" &&
    Number.isInteger(value.targetDays) &&
    value.targetDays > 0 &&
    isValidDateTime(value.startDate) &&
    isValidDateTime(value.endDate) &&
    typeof value.status === "string" &&
    GOAL_STATUSES.includes(value.status as GoalStatus) &&
    (value.completedAt === undefined || isValidDateTime(value.completedAt))
  );
}

// Validates a saved daily check-in
export function isValidCheckIn(value: unknown): value is DailyCheckIn {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.id === "string" &&
    value.id.trim() !== "" &&
    isValidDateKey(value.date) &&
    typeof value.goalId === "string" &&
    value.goalId.trim() !== "" &&
    typeof value.stayedSugarFree === "boolean" &&
    typeof value.mood === "string" &&
    MOOD_LEVELS.includes(value.mood as MoodLevel) &&
    typeof value.craving === "string" &&
    CRAVING_LEVELS.includes(value.craving as CravingLevel) &&
    (value.note === undefined || typeof value.note === "string") &&
    isNonNegativeInteger(value.xpEarned) &&
    isValidDateTime(value.createdAt)
  );
}

// Validates and normalizes saved user progress
export function normalizeProgress(value: unknown): UserProgress {
  const defaultProgress: UserProgress = {
    profileName: "",
    activeGoal: null,
    pastGoals: [],
    checkIns: [],
    totalXp: 0,
    bestStreak: 0,
  };

  if (!isRecord(value)) {
    return defaultProgress;
  }

  const activeGoal =
    value.activeGoal === null
      ? null
      : isValidGoal(value.activeGoal) && value.activeGoal.status === "active"
        ? value.activeGoal
        : null;

  return {
    profileName: typeof value.profileName === "string" ? value.profileName : "",
    activeGoal,
    pastGoals: Array.isArray(value.pastGoals)
      ? value.pastGoals.filter(isValidGoal)
      : [],
    checkIns: Array.isArray(value.checkIns)
      ? value.checkIns.filter(isValidCheckIn)
      : [],
    totalXp: isNonNegativeInteger(value.totalXp) ? value.totalXp : 0,
    bestStreak: isNonNegativeInteger(value.bestStreak) ? value.bestStreak : 0,
  };
}