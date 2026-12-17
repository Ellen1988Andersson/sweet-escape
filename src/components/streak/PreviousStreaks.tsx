import { LayoutSection } from "../PageLayout";
import AppIcon from "../AppIcon";
import type { SugarFreeGoal } from "../../types/tracker";
import { calculateJourneyProgress } from "../../utils/progress";
import { formatDisplayDate } from "../../utils/date";
import { formatDays } from "../../utils/formatPlural";

interface PreviousStreaksProps {
  pastGoals: SugarFreeGoal[];
}

function getGoalStreakDays(goal: SugarFreeGoal): number {
  if (goal.status === "completed") {
    return goal.targetDays;
  }

  const endMs = goal.endDate ? new Date(goal.endDate).getTime() : Date.now();
  return calculateJourneyProgress(goal.startDate, goal.targetDays, endMs)
    .completedDays;
}

function PreviousStreaks({ pastGoals }: PreviousStreaksProps) {
  return (
    <LayoutSection label="Previous streaks">
      {pastGoals.length === 0 ? (
        <div className="rounded-2xl border-2 border-b-4 border-(--color-border-dark) bg-(--color-bg-light) px-4 py-4 text-center text-(--color-text-dark) shadow-(--color-shadow)">
          <p className="text-sm font-black">No previous goals yet</p>
          <p className="mt-1 text-xs font-semibold text-(--color-text-dark)">
            Completed or ended goals will appear here with their streak length.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {pastGoals.map((goal) => {
            const days = getGoalStreakDays(goal);
            const isCompleted = goal.status === "completed";

            return (
              <div
                key={goal.id}
                className="flex items-center justify-between gap-3 rounded-2xl border-2 border-b-4 border-(--color-border-dark) bg-(--color-bg-light) px-4 py-3.5 text-(--color-text-dark) shadow-(--color-shadow)"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-base font-black">{formatDays(days)}</p>
                    <span className="rounded-full border border-(--color-border-dark) bg-(--color-bg-dark) px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-(--color-bg-light)">
                      {isCompleted ? "Completed" : "Ended"}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-(--color-text-dark)">
                    Target: {goal.targetDays} days · Started{" "}
                    {formatDisplayDate(goal.startDate)}
                  </p>
                </div>

                <AppIcon
                  icon={isCompleted ? "fa6-solid:check" : "fa6-solid:minus"}
                  size={26}
                />
              </div>
            );
          })}
        </div>
      )}
    </LayoutSection>
  );
}

export default PreviousStreaks;