import { LayoutSection } from "../PageLayout";
import ProgressBar from "../ProgressBar";

interface CurrentGoalProps {
  completedDays: number;
  goalDays: number;
  hasStarted: boolean;
  startsInHours: number;
  startsInMinutes: number;
  isGoalCompleted: boolean;
  hoursLeft: number;
  minutesLeft: number;
  goalPercentage: number;
  dailyPercentage: number;
}

function CurrentGoal({
  completedDays,
  goalDays,
  hasStarted,
  startsInHours,
  startsInMinutes,
  isGoalCompleted,
  hoursLeft,
  minutesLeft,
  goalPercentage,
  dailyPercentage,
}: CurrentGoalProps) {
  return (
    <LayoutSection label={`Current goal · ${completedDays} / ${goalDays} days`}>
      <div className="space-y-4">
        <ProgressBar
          label="Goal progress"
          sublabel={`${completedDays} / ${goalDays} days`}
          percentage={goalPercentage}
        />

        <ProgressBar
          label={!hasStarted ? "New period starts" : "Current 24h cycle"}
          sublabel={
            !hasStarted
              ? `Starts in ${startsInHours}h ${startsInMinutes}m (00:00)`
              : isGoalCompleted
                ? "Completed"
                : `${hoursLeft}h ${minutesLeft}m left`
          }
          percentage={dailyPercentage}
        />
      </div>
    </LayoutSection>
  );
}

export default CurrentGoal;