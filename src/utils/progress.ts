import {
  MS_PER_MINUTE,
  addDays,
  diffCalendarDays,
  parseToLocalStartOfDay,
  toLocalDateKey,
} from "./date";

export interface JourneyProgress {
  completedDays: number;
  goalDays: number;
  goalPercentage: number;
  dailyPercentage: number;
  hoursLeft: number;
  minutesLeft: number;
  isGoalCompleted: boolean;
  hasStarted: boolean;
  startsInHours: number;
  startsInMinutes: number;
}

export interface WeekDayStatus {
  label: string;
  dateKey: string;
  isCompleted: boolean;
  isToday: boolean;
}

export function calculateJourneyProgress(
  startDate: string | number,
  goalDays: number,
  now: number = Date.now(),
): JourneyProgress {
  const periodStart = parseToLocalStartOfDay(startDate);

  if (!periodStart || goalDays <= 0 || !Number.isFinite(goalDays)) {
    return {
      completedDays: 0,
      goalDays: Math.max(0, goalDays),
      goalPercentage: 0,
      dailyPercentage: 0,
      hoursLeft: 24,
      minutesLeft: 0,
      isGoalCompleted: false,
      hasStarted: true,
      startsInHours: 0,
      startsInMinutes: 0,
    };
  }

  if (now < periodStart.getTime()) {
    const remainingUntilStartMs = periodStart.getTime() - now;
    const totalMinutesUntilStart = Math.ceil(
      remainingUntilStartMs / MS_PER_MINUTE,
    );

    return {
      completedDays: 0,
      goalDays,
      goalPercentage: 0,
      dailyPercentage: 0,
      hoursLeft: 24,
      minutesLeft: 0,
      isGoalCompleted: false,
      hasStarted: false,
      startsInHours: Math.floor(totalMinutesUntilStart / 60),
      startsInMinutes: totalMinutesUntilStart % 60,
    };
  }

  const nowDate = new Date(now);
  const startOfCurrentDay = new Date(
    nowDate.getFullYear(),
    nowDate.getMonth(),
    nowDate.getDate(),
  );

  // Use calendar days instead of fixed 24-hour periods.
  const completedDays = Math.max(
    0,
    diffCalendarDays(periodStart, startOfCurrentDay),
  );

  if (completedDays >= goalDays) {
    return {
      completedDays: goalDays,
      goalDays,
      goalPercentage: 100,
      dailyPercentage: 100,
      hoursLeft: 0,
      minutesLeft: 0,
      isGoalCompleted: true,
      hasStarted: true,
      startsInHours: 0,
      startsInMinutes: 0,
    };
  }

  const nextMidnight = addDays(startOfCurrentDay, 1);
  const dayDurationMs = nextMidnight.getTime() - startOfCurrentDay.getTime();
  const elapsedInCurrentDay = now - startOfCurrentDay.getTime();

  const goalPercentage = Math.min(
    100,
    Math.round((completedDays / goalDays) * 100),
  );

  const dailyPercentage = Math.min(
    100,
    Math.max(0, Math.floor((elapsedInCurrentDay / dayDurationMs) * 100)),
  );

  const remainingMs = Math.max(0, nextMidnight.getTime() - now);
  const totalRemainingMinutes = Math.ceil(remainingMs / MS_PER_MINUTE);

  return {
    completedDays,
    goalDays,
    goalPercentage,
    dailyPercentage,
    hoursLeft: Math.floor(totalRemainingMinutes / 60),
    minutesLeft: totalRemainingMinutes % 60,
    isGoalCompleted: false,
    hasStarted: true,
    startsInHours: 0,
    startsInMinutes: 0,
  };
}

export function getCurrentWeekCalendar(
  startDate: string | number | null,
  endDate: string | number | null = null,
  now: number = Date.now(),
): WeekDayStatus[] {
  const today = new Date(now);
  const startOfToday = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  );

  const currentDayIndex = today.getDay() === 0 ? 6 : today.getDay() - 1;
  const startOfWeek = new Date(startOfToday);
  startOfWeek.setDate(startOfToday.getDate() - currentDayIndex);

  const parsedStart = startDate ? parseToLocalStartOfDay(startDate) : null;
  const periodStartMs = parsedStart ? parsedStart.getTime() : null;
  const endMs = endDate ? new Date(endDate).getTime() : now;

  const weekLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  return weekLabels.map((label, index) => {
    const dayStart = new Date(startOfWeek);
    dayStart.setDate(startOfWeek.getDate() + index);

    const nextDayMidnight = new Date(dayStart);
    nextDayMidnight.setDate(dayStart.getDate() + 1);

    const isToday = dayStart.getTime() === startOfToday.getTime();
    const hasMidnightPassed = now >= nextDayMidnight.getTime();

    const wasActiveDuringDay =
      periodStartMs !== null &&
      !Number.isNaN(periodStartMs) &&
      periodStartMs <= dayStart.getTime() &&
      endMs >= nextDayMidnight.getTime();

    return {
      label,
      dateKey: toLocalDateKey(dayStart),
      isCompleted: hasMidnightPassed && wasActiveDuringDay,
      isToday,
    };
  });
}