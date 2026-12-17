import { useCallback, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type {
  DailyCheckIn,
  GoalDuration,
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
import { addDays, toLocalDateKey } from "../utils/date";
import Toast from "../components/Toast";
import {
  ProgressContext,
  type CheckInInput,
  type ProgressContextValue,
} from "./progressContextInstance";

const CHECK_IN_XP_REWARD = 10;

interface ToastState {
  id: number;
  message: string;
  icon?: string;
}

function getInitialProgressState() {
  const loaded = loadProgress();

  if (!loaded.success) {
    return {
      data: loaded.data,
      error: loaded.error ?? null,
    };
  }

  if (loaded.data.activeGoal) {
    const journey = calculateJourneyProgress(
      loaded.data.activeGoal.startDate,
      loaded.data.activeGoal.targetDays,
      Date.now(),
    );

    if (journey.isGoalCompleted) {
      const completed = completeActiveGoal();

      return {
        data: completed.success ? completed.data : loaded.data,
        error: completed.success ? null : (completed.error ?? null),
      };
    }
  }

  return {
    data: loaded.data,
    error: null,
  };
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [initialState] = useState(getInitialProgressState);
  const [progress, setProgress] = useState<UserProgress>(initialState.data);
  const [storageError, setStorageError] = useState<string | null>(
    initialState.error,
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
      const currentMs = Date.now();
      setNow(currentMs);

      setProgress((prev) => {
        if (!prev.activeGoal) return prev;

        const journey = calculateJourneyProgress(
          prev.activeGoal.startDate,
          prev.activeGoal.targetDays,
          currentMs,
        );

        if (journey.isGoalCompleted) {
          const result = completeActiveGoal();

          if (!result.success) {
            setStorageError(result.error ?? "Could not complete your goal.");
            return prev;
          }

          setStorageError(null);
          return result.data;
        }

        return prev;
      });
    }, 60 * 1000);

    return () => window.clearInterval(interval);
  }, []);

  const todayKey = toLocalDateKey(new Date(now));

  const todaysCheckIn = useMemo(() => {
    return progress.checkIns.find((item) => item.date === todayKey) ?? null;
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
      const endDate = addDays(startDate, targetDays);

      const newGoal: SugarFreeGoal = {
        id: crypto.randomUUID(),
        targetDays,
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString(),
        status: "active",
      };

      const result = startNewGoal(newGoal, profileName);

      if (!result.success) {
        setStorageError(result.error ?? "Could not save your new goal.");
        return false;
      }

      setProgress(result.data);
      setStorageError(null);
      setNow(Date.now());

      return true;
    },
    [],
  );

  const submitCheckIn = useCallback(
    (input: CheckInInput): boolean => {
      if (!progress.activeGoal) {
        return false;
      }

      const goalId = progress.activeGoal.id;

      const checkIn: DailyCheckIn = {
        id: crypto.randomUUID(),
        date: toLocalDateKey(),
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

      if (!input.stayedSugarFree) {
        const endResult = endActiveGoal();

        if (!endResult.success) {
          setProgress(checkInResult.data);
          setStorageError(endResult.error ?? "Could not end your goal.");
          return false;
        }

        setProgress(endResult.data);
        setStorageError(null);
        return true;
      }

      setProgress(checkInResult.data);
      setStorageError(null);

      return true;
    },
    [progress.activeGoal],
  );

  const updateGoalDuration = useCallback((newTargetDays: number): boolean => {
    const result = updateActiveGoalDuration(newTargetDays);

    if (!result.success) {
      setStorageError(result.error ?? "Could not update your goal.");
      return false;
    }

    setProgress(result.data);
    setStorageError(null);
    setNow(Date.now());

    return true;
  }, []);

  const breakActiveGoal = useCallback((): boolean => {
    const result = endActiveGoal();

    if (!result.success) {
      setStorageError(result.error ?? "Could not end your goal.");
      return false;
    }

    setProgress(result.data);
    setStorageError(null);

    return true;
  }, []);

  const updateProfileName = useCallback((name: string): boolean => {
    const result = updateSavedProfileName(name);

    if (!result.success) {
      setStorageError(result.error ?? "Could not update your profile name.");
      return false;
    }

    setProgress(result.data);
    setStorageError(null);

    return true;
  }, []);

  const resetProgress = useCallback((): boolean => {
    const result = resetAllProgress();

    if (!result.success) {
      setStorageError(result.error ?? "Could not reset your progress.");
      return false;
    }

    setProgress(result.data);
    setStorageError(null);

    return true;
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