import { LayoutSection } from "../PageLayout";
import StatTile from "../StatTile";

interface ProfileStatisticsProps {
  effectiveBestStreak: number;
  currentStreakDays: number;
  totalCheckInsCount: number;
  completedGoalsCount: number;
}

function ProfileStatistics({
  effectiveBestStreak,
  currentStreakDays,
  totalCheckInsCount,
  completedGoalsCount,
}: ProfileStatisticsProps) {
  return (
    <LayoutSection label="Statistics">
      <div className="mt-4 grid grid-cols-2 gap-3">
        <StatTile
          icon="solar:cup-star-bold"
          value={effectiveBestStreak}
          label="Best streak (days)"
        />

        <StatTile
          icon="solar:fire-bold"
          value={currentStreakDays}
          label="Current streak"
        />

        <StatTile
          icon="fa6-solid:check"
          value={totalCheckInsCount}
          label="Total check-ins"
        />

        <StatTile
          icon="solar:medal-ribbons-star-bold"
          value={completedGoalsCount}
          label="Completed goals"
        />
      </div>
    </LayoutSection>
  );
}

export default ProfileStatistics;