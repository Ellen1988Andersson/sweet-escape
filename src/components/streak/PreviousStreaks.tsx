import { LayoutSection } from "../PageLayout";
import AppIcon from "../AppIcon";
import type { SugarFreeGoal } from "../../types/tracker";
import { calculateJourneyProgress } from "../../utils/progress";

interface PreviousStreaksProps {
	pastGoals: SugarFreeGoal[];
}

function formatGoalDate(isoDate: string): string {
	const parsed = new Date(isoDate);
	if (Number.isNaN(parsed.getTime())) return isoDate;

	return parsed.toLocaleDateString("en-US", {
		month: "short",
		day: "numeric",
		year: "numeric",
	});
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
		<LayoutSection
			label="Previous streaks"
			badgeVariant="champagne"
			variant="emeraldInk"
		>
			{pastGoals.length === 0 ? (
				<div className="rounded-2xl border-2 border-b-4 border-(--color-primary-dark) bg-(--color-badge) px-4 py-4 text-center text-(--color-badge-text) shadow-[inset_0_2px_0_rgba(255,255,255,0.45)]">
					<p className="text-sm font-black">No previous goals yet</p>
					<p className="mt-1 text-xs font-semibold text-(--color-badge-text)/85">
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
								className="flex items-center justify-between gap-3 rounded-2xl border-2 border-b-4 border-(--color-primary-dark) bg-(--color-badge) px-4 py-3.5 text-(--color-badge-text) shadow-[inset_0_2px_0_rgba(255,255,255,0.45)]"
							>
								<div className="min-w-0">
									<div className="flex flex-wrap items-center gap-2">
										<p className="text-base font-black">
											{days} {days === 1 ? "day" : "days"}
										</p>
										<span className="rounded-full border border-(--color-primary-dark) bg-(--color-primary) px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-white">
											{isCompleted ? "Completed" : "Ended"}
										</span>
									</div>
									<p className="mt-1 text-xs font-semibold text-(--color-badge-text)/85">
										Target: {goal.targetDays} days · Started{" "}
										{formatGoalDate(goal.startDate)}
									</p>
								</div>

								<AppIcon
									icon={
										isCompleted
											? "solar:check-circle-bold"
											: "solar:history-bold"
									}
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