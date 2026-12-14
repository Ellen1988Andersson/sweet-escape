import { LayoutSection } from "../PageLayout";
import ProgressBar from "../ProgressBar";
import SpeechBubble from "../SpeechBubble";

interface CurrentGoalProps {
	completedDays: number;
	goalDays: number;
	progressMessage: string;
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
	progressMessage,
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
		<LayoutSection
			label="Current goal"
			badgeVariant="champagne"
			variant="emeraldInk"
		>
			<h2 className="text-lg font-black text-(--color-badge)">
				{completedDays} / {goalDays} days
			</h2>

			<div className="mt-2 flex items-end justify-end gap-2">
				<div className="mb-3">
					<SpeechBubble variant="champagne" tail="right">
						<p>{progressMessage}</p>
					</SpeechBubble>
				</div>

				<img
					src="/images/peekaboo.png"
					alt="Sugar peeking over the divider"
					className="h-20 w-24 shrink-0 object-contain object-bottom sm:h-24 sm:w-28"
				/>
			</div>

			<div className="space-y-5 border-t-2 border-(--color-badge)/15 pt-5">
				<ProgressBar
					label="Goal progress"
					sublabel={`${completedDays} / ${goalDays} days`}
					percentage={goalPercentage}
					variant="light"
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
					variant="light"
				/>
			</div>
		</LayoutSection>
	);
}

export default CurrentGoal;