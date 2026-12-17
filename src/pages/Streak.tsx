import PageLayout from "../components/PageLayout";
import CurrentStreak from "../components/streak/CurrentStreak";
import BestStreak from "../components/streak/BestStreak";
import StreakMilestones from "../components/streak/StreakMilestones";
import PreviousStreaks from "../components/streak/PreviousStreaks";

import { useProgress } from "../hooks/useProgress";
import { formatDays } from "../utils/formatPlural";

function Streak() {
  const {
    progress,
    currentStreakDays,
    effectiveBestStreak,
    hasCheckedInToday,
  } = useProgress();

  const activeGoal = progress.activeGoal;
  const hasActiveGoal = activeGoal !== null;

  const streakLabel = formatDays(currentStreakDays);
  const bestStreakLabel = formatDays(effectiveBestStreak);

  const isMatchingRecord =
    hasActiveGoal &&
    currentStreakDays > 0 &&
    currentStreakDays >= effectiveBestStreak;

  const daysToBeatRecord = Math.max(
    0,
    effectiveBestStreak + 1 - currentStreakDays,
  );

  const sugarMessage = !hasActiveGoal
    ? {
        image: "/images/excited.png",
        alt: "Sugar excited about starting a new streak",
        title: "No streak? Let's fix that.",
        body: "Sugar thinks it won. How embarrassing. Pick a new goal and let's prove it wrong!",
      }
    : currentStreakDays === 0
      ? {
          image: "/images/love.png",
          alt: "Sugar shows loving hearts",
          title: "Your comeback starts NOW!",
          body: hasCheckedInToday
            ? "You've checked in! That's your first move. Keep showing up and let's build something worth bragging about."
            : "Your first move is waiting. Complete today's check-in and let's get this streak rolling!",
        }
      : isMatchingRecord
        ? {
            image: "/images/celebrating.png",
            alt: "Sugar celebrating your personal record",
            title: "DAMN! A NEW RECORD!",
            body: `You've hit ${streakLabel}! That's your longest streak yet. Look at you making sugar nervous!`,
          }
        : {
            image: "/images/confident.png",
            alt: "Sugar looking confident about your streak",
            title: "You're on a roll!",
            body: `${streakLabel} and counting! Sugar doesn't stand a chance when you're this determined. Keep that energy going!`,
          };

  return (
    <PageLayout title="My Streak">
      <CurrentStreak
        streakLabel={streakLabel}
        hasActiveGoal={hasActiveGoal}
        hasCheckedInToday={hasCheckedInToday}
        sugarMessage={sugarMessage}
      />

      <BestStreak
        bestStreakLabel={bestStreakLabel}
        effectiveBestStreak={effectiveBestStreak}
        isMatchingRecord={isMatchingRecord}
        daysToBeatRecord={daysToBeatRecord}
        hasActiveGoal={hasActiveGoal}
      />

      <StreakMilestones effectiveBestStreak={effectiveBestStreak} />

      <PreviousStreaks pastGoals={progress.pastGoals} />
    </PageLayout>
  );
}

export default Streak;