import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type {
  CravingLevel,
  DailyCheckIn,
  GoalDuration,
  MoodLevel,
  SugarFreeGoal,
  UserProgress,
} from "../types/tracker";
import {
  completeActiveGoal,
  endActiveGoal,
  loadProgress,
  resetAllProgress,
  saveCheckIn,
  startNewGoal,
  updateActiveGoalDuration,
  updateSavedProfileName,
} from "../utils/storage";
import { calculateJourneyProgress } from "../utils/progress";
import Toast from "../components/Toast";

const MS_PER_DAY = 24 * 60 * 60 * 1000;
const CHECK_IN_XP_REWARD = 10;

export function getLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export interface CheckInInput {
  stayedSugarFree: boolean;
  mood: MoodLevel;
  craving: CravingLevel;
  note?: string;
}

interface ToastState {
  id: number;
  message: string;
  icon?: string;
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

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [initialResult] = useState(() => loadProgress());
  const [progress, setProgress] = useState<UserProgress>(initialResult.data);
  const [storageError, setStorageError] = useState<string | null>(
    initialResult.error ?? null,
  );
  const [now, setNow] = useState<number>(() => Date.now());
  const [toast, setToast] = useState<ToastState | null>(null);

  const showToast = useCallback((message: string, icon?: string) => {
    setToast({ id: Date.now(), message, icon });
  }, []);

  const closeToast = useCallback(() => {
    setToast(null);
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setNow(Date.now());
    }, 60 * 1000);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!progress.activeGoal) return;

    const journey = calculateJourneyProgress(
      progress.activeGoal.startDate,
      progress.activeGoal.targetDays,
      now,
    );

    if (journey.isGoalCompleted) {
      const result = completeActiveGoal();
      setProgress(result.data);
      if (!result.success && result.error) {
        setStorageError(result.error);
      }
    }
  }, [progress.activeGoal, now]);

  const todayKey = getLocalDateKey(new Date(now));

  const todaysCheckIn = useMemo(() => {
    return (
      progress.checkIns.find((item) => item.date === todayKey) ?? null
    );
  }, [progress.checkIns, todayKey]);

  const currentStreakDays = useMemo(() => {
    if (!progress.activeGoal) return 0;
    return calculateJourneyProgress(
      progress.activeGoal.startDate,
      progress.activeGoal.targetDays,
      now,
    ).completedDays;
  }, [progress.activeGoal, now]);

  const effectiveBestStreak = Math.max(progress.bestStreak, currentStreakDays);

  const startGoal = useCallback(
    (
      targetDays: GoalDuration,
      profileName?: string,
      startTomorrow: boolean = false,
    ): boolean => {
      if (!Number.isFinite(targetDays) || targetDays <= 0) {
        return false;
      }

      const current = new Date();
      const startDate = new Date(
        current.getFullYear(),
        current.getMonth(),
        current.getDate() + (startTomorrow ? 1 : 0),
        0,
        0,
        0,
        0,
      );
      const endDate = new Date(startDate.getTime() + targetDays * MS_PER_DAY);

      const newGoal: SugarFreeGoal = {
        id: crypto.randomUUID(),
        targetDays,
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
        status: "active",
      };

      const result = startNewGoal(newGoal, profileName);
      setProgress(result.data);
      setStorageError(result.success ? null : (result.error ?? null));
      setNow(Date.now());
      return result.success;
    },
    [],
  );

  const submitCheckIn = useCallback(
    (input: CheckInInput): boolean => {
      const goalId = progress.activeGoal?.id ?? "no-active-goal";

      const checkIn: DailyCheckIn = {
        id: crypto.randomUUID(),
        date: getLocalDateKey(),
        goalId,
        stayedSugarFree: input.stayedSugarFree,
        mood: input.mood,
        craving: input.craving,
        note: input.note?.trim() || undefined,
        xpEarned: CHECK_IN_XP_REWARD,
        createdAt: new Date().toISOString(),
      };

      const checkInResult = saveCheckIn(checkIn);
      if (!checkInResult.success) {
        setStorageError(checkInResult.error ?? "Could not save check-in.");
        return false;
      }

      if (!input.stayedSugarFree && progress.activeGoal) {
        const endResult = endActiveGoal();
        setProgress(endResult.data);
        setStorageError(endResult.success ? null : (endResult.error ?? null));
        return endResult.success;
      }

      setProgress(checkInResult.data);
      setStorageError(null);
      return true;
    },
    [progress.activeGoal],
  );

  const updateGoalDuration = useCallback((newTargetDays: number): boolean => {
    const result = updateActiveGoalDuration(newTargetDays);
    setProgress(result.data);
    setStorageError(result.success ? null : (result.error ?? null));
    setNow(Date.now());
    return result.success;
  }, []);

  const breakActiveGoal = useCallback((): boolean => {
    const result = endActiveGoal();
    setProgress(result.data);
    setStorageError(result.success ? null : (result.error ?? null));
    return result.success;
  }, []);

  const updateProfileName = useCallback((name: string): boolean => {
    const result = updateSavedProfileName(name);
    setProgress(result.data);
    setStorageError(result.success ? null : (result.error ?? null));
    return result.success;
  }, []);

  const resetProgress = useCallback((): boolean => {
    const result = resetAllProgress();
    setProgress(result.data);
    setStorageError(result.success ? null : (result.error ?? null));
    return result.success;
  }, []);

  const clearStorageError = useCallback(() => {
    setStorageError(null);
  }, []);

  const value = useMemo<ProgressContextValue>(
    () => ({
      progress,
      storageError,
      todaysCheckIn,
      hasCheckedInToday: todaysCheckIn !== null,
      currentStreakDays,
      effectiveBestStreak,
      showToast,
      startGoal,
      submitCheckIn,
      updateGoalDuration,
      breakActiveGoal,
      updateProfileName,
      resetProgress,
      clearStorageError,
    }),
    [
      progress,
      storageError,
      todaysCheckIn,
      currentStreakDays,
      effectiveBestStreak,
      showToast,
      startGoal,
      submitCheckIn,
      updateGoalDuration,
      breakActiveGoal,
      updateProfileName,
      resetProgress,
      clearStorageError,
    ],
  );

  return (
    <ProgressContext.Provider value={value}>
      {children}
      <Toast
        key={toast?.id ?? 0}
        open={toast !== null}
        message={toast?.message ?? ""}
        icon={toast?.icon}
        onClose={closeToast}
      />
    </ProgressContext.Provider>
  );
}