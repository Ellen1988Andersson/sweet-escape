import AppIcon from "../AppIcon";
import Button from "../Button";

interface ProfileCurrentGoalProps {
  targetDays: number;
  completedDays: number;
  goalDays: number;
  formattedStartDate: string;
  onChangeGoal: () => void;
}

function ProfileCurrentGoal({
  targetDays,
  completedDays,
  goalDays,
  formattedStartDate,
  onChangeGoal,
}: ProfileCurrentGoalProps) {
  return (
    <div className="space-y-4">
      <div className="rounded-2xl border-2 border-b-4 border-(--color-border-dark) bg-(--color-bg-light) p-4 text-(--color-text-dark) shadow-[inset_0_2px_0_rgba(255,255,255,0.45)]">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-xl font-black">
              {targetDays}-day sugar-free goal
            </h2>
            <p className="mt-1 text-xs font-semibold text-(--color-text-dark)">
              Started {formattedStartDate}
            </p>
            <p className="text-xs font-semibold text-(--color-text-dark)">
              {completedDays} / {goalDays} days completed
            </p>
          </div>

          <AppIcon icon="solar:calendar-bold" size={30} />
        </div>
      </div>

      <div className="flex justify-end">
        <Button type="button" variant="secondary" onClick={onChangeGoal}>
          CHANGE GOAL
        </Button>
      </div>
    </div>
  );
}

export default ProfileCurrentGoal;