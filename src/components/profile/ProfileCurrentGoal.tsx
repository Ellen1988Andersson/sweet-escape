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
			<div className="rounded-2xl border-2 border-b-4 border-(--color-primary-dark) bg-(--color-badge) p-4 text-(--color-badge-text) shadow-[inset_0_2px_0_rgba(255,255,255,0.45)]">
				<div className="flex items-start justify-between gap-3">
					<div>
						<h2 className="mt-1 text-xl font-black">
							{targetDays}-day sugar-free goal
						</h2>
						<p className="mt-1 text-xs font-semibold text-(--color-badge-text)/80">
							Started {formattedStartDate} · {completedDays} / {goalDays} days
							completed
						</p>
					</div>

					<AppIcon icon="solar:calendar-bold" size={30} />
				</div>
			</div>

			<div className="flex flex-wrap items-center justify-between gap-3 pt-1">
				<p className="text-xs text-(--color-badge)/80">
					Adjust your target days or end your current goal.
				</p>
				<Button
					type="button"
					variant="secondary"
					onClick={onChangeGoal}
				>
					CHANGE GOAL
				</Button>
			</div>
		</div>
	);
}

export default ProfileCurrentGoal;