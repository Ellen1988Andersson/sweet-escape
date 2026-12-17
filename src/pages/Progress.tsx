import PageLayout, { LayoutSection } from "../components/PageLayout";
import GoalCalendar from "../components/GoalCalendar";
import NoActiveGoal from "../components/progress/NoActiveGoal";
import CurrentGoal from "../components/progress/CurrentGoal";
import WeeklyInsights from "../components/progress/WeeklyInsights";
import TotalXp from "../components/progress/TotalXp";

import { useProgress } from "../hooks/useProgress";
import type { DailyCheckIn } from "../types/tracker";

import {
  MOOD_LABELS,
  MOOD_IMAGES,
  CRAVING_LABELS,
  CRAVING_IMAGES,
} from "../constants/progressOptions";

import {
  calculateJourneyProgress,
  getCurrentWeekCalendar,
} from "../utils/progress";
import { formatDays } from "../utils/formatPlural";

function getMostFrequentValue<T extends string>(items: T[]): T | null {
  if (items.length === 0) return null;

  const counts = new Map<T, number>();
  let bestItem: T = items[0];
  let bestCount = 0;

  for (const item of items) {
    const nextCount = (counts.get(item) ?? 0) + 1;
    counts.set(item, nextCount);
    if (nextCount > bestCount) {
      bestCount = nextCount;
      bestItem = item;
    }
  }

  return bestItem;
}

function getWeeklyInsights(
  checkIns: DailyCheckIn[],
  weekDateKeys: Set<string>,
) {
  const thisWeeksCheckIns = checkIns.filter((item) =>
    weekDateKeys.has(item.date),
  );
  const source = thisWeeksCheckIns.length > 0 ? thisWeeksCheckIns : checkIns;

  const topMood = getMostFrequentValue(source.map((c) => c.mood));
  const topCraving = getMostFrequentValue(source.map((c) => c.craving));

  return {
    mostCommonMood: topMood ? (MOOD_LABELS[topMood] ?? topMood) : "",
    mostCommonMoodImage: topMood ? MOOD_IMAGES[topMood] : undefined,
    hasMoodData: Boolean(topMood),
    mostCommonCravings: topCraving
      ? (CRAVING_LABELS[topCraving] ?? topCraving)
      : "",
    mostCommonCravingImage: topCraving ? CRAVING_IMAGES[topCraving] : undefined,
    hasCravingData: Boolean(topCraving),
  };
}

function Progress() {
  const { progress } = useProgress();
  const activeGoal = progress.activeGoal;

  const pageTitle = "My Progress";

  if (!activeGoal) {
    return (
      <PageLayout title={pageTitle}>
        <NoActiveGoal />
      </PageLayout>
    );
  }

  const journey = calculateJourneyProgress(
    activeGoal.startDate,
    activeGoal.targetDays,
  );

  const weekDays = getCurrentWeekCalendar(activeGoal.startDate);

  const checkInDateKeys = new Set<string>(
    progress.checkIns
      .filter(
        (checkIn) =>
          checkIn.goalId === activeGoal.id && checkIn.stayedSugarFree,
      )
      .map((checkIn) => checkIn.date),
  );

  const weekDateKeys = new Set(weekDays.map((day) => day.dateKey));
  const {
    mostCommonMood,
    mostCommonMoodImage,
    hasMoodData,
    mostCommonCravings,
    mostCommonCravingImage,
    hasCravingData,
  } = getWeeklyInsights(progress.checkIns, weekDateKeys);

  const remainingDays = Math.max(0, journey.goalDays - journey.completedDays);
  const progressMessage = !journey.hasStarted
    ? `Starts at midnight (${journey.startsInHours}h ${journey.startsInMinutes}m left)!`
    : journey.isGoalCompleted
      ? "You reached your Sweet Escape goal!"
      : `${formatDays(remainingDays)} to go. Keep going!`;

  return (
    <PageLayout title={pageTitle}>
      {/* 1. Current goal & dual progress bars */}
      <CurrentGoal
        completedDays={journey.completedDays}
        goalDays={journey.goalDays}
        progressMessage={progressMessage}
        hasStarted={journey.hasStarted}
        startsInHours={journey.startsInHours}
        startsInMinutes={journey.startsInMinutes}
        isGoalCompleted={journey.isGoalCompleted}
        hoursLeft={journey.hoursLeft}
        minutesLeft={journey.minutesLeft}
        goalPercentage={journey.goalPercentage}
        dailyPercentage={journey.dailyPercentage}
      />

      {/* 2. Calendar & completed days */}
      <LayoutSection label="Calendar">
        <h2 className="text-lg font-black text-(--color-bg-light)">
          Completed days
        </h2>

        <GoalCalendar
          startDate={activeGoal.startDate}
          targetDays={activeGoal.targetDays}
          completedDays={journey.completedDays}
          checkInDateKeys={checkInDateKeys}
        />
      </LayoutSection>

      {/* 3. Weekly insights */}
      <WeeklyInsights
        mostCommonMood={mostCommonMood}
        mostCommonMoodImage={mostCommonMoodImage}
        hasMoodData={hasMoodData}
        mostCommonCravings={mostCommonCravings}
        mostCommonCravingImage={mostCommonCravingImage}
        hasCravingData={hasCravingData}
      />

      {/* 4. Total XP */}
      <TotalXp totalXp={progress.totalXp} />
    </PageLayout>
  );
}

export default Progress;