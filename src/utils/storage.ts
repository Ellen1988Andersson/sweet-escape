import type {
  UserProgress,
  SugarFreeGoal,
  DailyCheckIn,
  StorageResult,
} from "../types/tracker";
import { addDays } from "./date";
import { calculateJourneyProgress } from "./progress";
import { normalizeProgress } from "./validation";

const STORAGE_KEY = "sweet_escape_progress_v1";

export const DEFAULT_PROGRESS: UserProgress = {
  profileName: "",
  activeGoal: null,
  pastGoals: [],
  checkIns: [],
  totalXp: 0,
  bestStreak: 0,
};

// Maps browser storage errors to clear error messages
function getStorageErrorMessage(error: unknown): string {
  if (error instanceof DOMException) {
    if (error.name === "QuotaExceededError") {
      return "Storage quota exceeded. Unable to save your progress.";
    }
    if (error.name === "SecurityError") {
      return "Browser storage is blocked. Enable cookies/site data to save progress.";
    }
  }
  return "An unexpected storage error occurred.";
}

// Loads and validates user progress from localStorage
export function loadProgress(): StorageResult<UserProgress> {
  let raw: string | null;

  try {
    raw = localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    return {
      success: false,
      data: DEFAULT_PROGRESS,
      error: getStorageErrorMessage(error),
    };
  }

  if (!raw) {
    return { success: true, data: DEFAULT_PROGRESS };
  }

  try {
    const parsed: unknown = JSON.parse(raw);

    if (
      typeof parsed !== "object" ||
      parsed === null ||
      Array.isArray(parsed)
    ) {
      throw new Error("Invalid saved data structure");
    }

    return {
      success: true,
      data: normalizeProgress(parsed),
    };
  } catch {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore secondary removal errors.
    }

    return {
      success: false,
      data: DEFAULT_PROGRESS,
      error: "Saved data was corrupted and has been reset.",
    };
  }
}

// Saves the entire user progress object to localStorage
export function saveProgress(
  progress: UserProgress,
): StorageResult<UserProgress> {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    return { success: true, data: progress };
  } catch (error) {
    return {
      success: false,
      data: progress,
      error: getStorageErrorMessage(error),
    };
  }
}

// Starts a new sugar-free goal, optionally saves profileName, and archives any active goal
export function startNewGoal(
  newGoal: SugarFreeGoal,
  profileName?: string,
): StorageResult<UserProgress> {
  const loaded = loadProgress();

  if (!loaded.success) {
    return loaded;
  }

  const current = loaded.data;

  const updatedPastGoals = current.activeGoal
    ? [
        {
          ...current.activeGoal,
          endDate: new Date().toISOString(),
          status: "ended" as const,
        },
        ...current.pastGoals,
      ]
    : current.pastGoals;

  const trimmedName = profileName?.trim();

  const updated: UserProgress = {
    ...current,
    profileName:
      trimmedName !== undefined && trimmedName !== ""
        ? trimmedName
        : current.profileName,
    activeGoal: newGoal,
    pastGoals: updatedPastGoals,
  };

  return saveProgress(updated);
}

// Marks the active goal as completed and updates bestStreak
export function completeActiveGoal(): StorageResult<UserProgress> {
  const loaded = loadProgress();

  if (!loaded.success) {
    return loaded;
  }

  const current = loaded.data;

  if (!current.activeGoal) {
    return { success: true, data: current };
  }

  const nowIso = new Date().toISOString();
  const completedGoal: SugarFreeGoal = {
    ...current.activeGoal,
    endDate: nowIso,
    completedAt: nowIso,
    status: "completed",
  };

  const newBestStreak = Math.max(
    current.bestStreak,
    current.activeGoal.targetDays,
  );

  const updated: UserProgress = {
    ...current,
    activeGoal: null,
    pastGoals: [completedGoal, ...current.pastGoals],
    bestStreak: newBestStreak,
  };

  return saveProgress(updated);
}

// Updates targetDays on the active goal, or marks it completed if already reached
export function updateActiveGoalDuration(
  newTargetDays: number,
): StorageResult<UserProgress> {
  const loaded = loadProgress();

  if (!loaded.success) {
    return loaded;
  }

  const current = loaded.data;
  const activeGoal = current.activeGoal;

  if (!activeGoal || !Number.isFinite(newTargetDays) || newTargetDays <= 0) {
    return { success: true, data: current };
  }

  const { completedDays } = calculateJourneyProgress(
    activeGoal.startDate,
    activeGoal.targetDays,
  );

  if (newTargetDays <= completedDays) {
    const nowIso = new Date().toISOString();
    const completedGoal: SugarFreeGoal = {
      ...activeGoal,
      targetDays: newTargetDays,
      endDate: nowIso,
      completedAt: nowIso,
      status: "completed",
    };

    return saveProgress({
      ...current,
      activeGoal: null,
      pastGoals: [completedGoal, ...current.pastGoals],
      bestStreak: Math.max(current.bestStreak, completedDays),
    });
  }

  const startDate = new Date(activeGoal.startDate);
  const updatedEndDate = Number.isNaN(startDate.getTime())
    ? activeGoal.endDate
    : addDays(startDate, newTargetDays).toISOString();

  const updatedGoal: SugarFreeGoal = {
    ...activeGoal,
    targetDays: newTargetDays,
    endDate: updatedEndDate,
  };

  return saveProgress({
    ...current,
    activeGoal: updatedGoal,
  });
}

// Ends/breaks the active goal and updates bestStreak if a new record was reached
export function endActiveGoal(): StorageResult<UserProgress> {
  const loaded = loadProgress();

  if (!loaded.success) {
    return loaded;
  }

  const current = loaded.data;

  if (!current.activeGoal) {
    return { success: true, data: current };
  }

  const { completedDays } = calculateJourneyProgress(
    current.activeGoal.startDate,
    current.activeGoal.targetDays,
  );

  const endedGoal: SugarFreeGoal = {
    ...current.activeGoal,
    endDate: new Date().toISOString(),
    status: "ended",
  };

  const updated: UserProgress = {
    ...current,
    activeGoal: null,
    pastGoals: [endedGoal, ...current.pastGoals],
    bestStreak: Math.max(current.bestStreak, completedDays),
  };

  return saveProgress(updated);
}

// Saves or updates a daily check-in (max one XP reward per calendar day)
export function saveCheckIn(
  checkIn: DailyCheckIn,
): StorageResult<UserProgress> {
  const loaded = loadProgress();

  if (!loaded.success) {
    return loaded;
  }

  const current = loaded.data;

  const existingIndex = current.checkIns.findIndex(
    (item) => item.date === checkIn.date,
  );

  const alreadyEarnedToday = current.checkIns.some(
    (item) => item.date === checkIn.date && item.xpEarned > 0,
  );

  const effectiveXpEarned = alreadyEarnedToday
    ? (current.checkIns[existingIndex]?.xpEarned ?? 0)
    : checkIn.xpEarned;

  const normalizedCheckIn: DailyCheckIn = {
    ...checkIn,
    xpEarned: effectiveXpEarned,
  };

  let updatedCheckIns: DailyCheckIn[];
  let xpDelta = 0;

  if (existingIndex >= 0) {
    xpDelta = effectiveXpEarned - current.checkIns[existingIndex].xpEarned;
    updatedCheckIns = [...current.checkIns];
    updatedCheckIns[existingIndex] = normalizedCheckIn;
  } else {
    xpDelta = effectiveXpEarned;
    updatedCheckIns = [normalizedCheckIn, ...current.checkIns];
  }

  const updated: UserProgress = {
    ...current,
    checkIns: updatedCheckIns,
    totalXp: Math.max(0, current.totalXp + xpDelta),
  };

  return saveProgress(updated);
}

// Updates the saved profile name
export function updateSavedProfileName(
  name: string,
): StorageResult<UserProgress> {
  const loaded = loadProgress();

  if (!loaded.success) {
    return loaded;
  }

  return saveProgress({
    ...loaded.data,
    profileName: name.trim(),
  });
}

// Resets all stored user progress
export function resetAllProgress(): StorageResult<UserProgress> {
  try {
    localStorage.removeItem(STORAGE_KEY);
    return { success: true, data: DEFAULT_PROGRESS };
  } catch (error) {
    return {
      success: false,
      data: DEFAULT_PROGRESS,
      error: getStorageErrorMessage(error),
    };
  }
}