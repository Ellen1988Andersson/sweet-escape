import { LayoutSection } from "../PageLayout";
import AppIcon from "../AppIcon";
import { formatDays } from "../../utils/formatPlural";

interface BestStreakProps {
  bestStreakLabel: string;
  effectiveBestStreak: number;
  isMatchingRecord: boolean;
  daysToBeatRecord: number;
  hasActiveGoal: boolean;
}

function BestStreak({
  bestStreakLabel,
  effectiveBestStreak,
  isMatchingRecord,
  daysToBeatRecord,
  hasActiveGoal,
}: BestStreakProps) {
  return (
    <LayoutSection label="Best streak">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black tracking-tight text-(--color-bg-light)">
            {bestStreakLabel}
          </h2>
          <p className="mt-1 text-sm font-semibold text-(--color-bg-light)">
            {effectiveBestStreak === 0
              ? "Complete your first day to set a record."
              : isMatchingRecord
                ? "You're matching your all-time best right now!"
                : hasActiveGoal
                  ? `${formatDays(daysToBeatRecord)} away from beating your record.`
                  : "Your longest sugar-free run so far. Can you beat it?"}
          </p>
        </div>
        <AppIcon icon="solar:cup-star-bold" size={36} strongShadow />
      </div>
    </LayoutSection>
  );
}

export default BestStreak;