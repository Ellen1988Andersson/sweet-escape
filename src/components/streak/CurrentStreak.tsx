import { LayoutSection } from "../PageLayout";
import SpeechBubble from "../SpeechBubble";
import Button from "../Button";
import AppIcon from "../AppIcon";
import type { SugarFreeGoal } from "../../types/tracker";

interface CurrentStreakProps {
	currentStreakDays: number;
	streakLabel: string;
	activeGoal: SugarFreeGoal | null;
	hasActiveGoal: boolean;
	hasCheckedInToday: boolean;
	sugarMessage: {
		image: string;
		alt: string;
		title: string;
		body: string;
	};
}

function CurrentStreak({
	streakLabel,
	activeGoal,
	hasActiveGoal,
	hasCheckedInToday,
	sugarMessage,
}: CurrentStreakProps) {
	return (
		<LayoutSection
			label="Current streak"
			badgeVariant="champagne"
			variant="emeraldInk"
		>
			<div className="flex items-start justify-between gap-4">
				<div>
					<h2 className="text-3xl font-black tracking-tight text-(--color-badge)">
						{streakLabel}
					</h2>
					{hasActiveGoal && activeGoal && (
						<p className="mt-1 text-sm font-semibold text-(--color-badge)/80">
							Goal target: {activeGoal.targetDays} sugar-free days
						</p>
					)}
				</div>
				<AppIcon icon="solar:fire-bold" size={38} strongShadow />
			</div>

			<div className="mt-5 flex items-center gap-3 border-t-2 border-(--color-badge)/15 pt-4">
				<img
					src={sugarMessage.image}
					alt={sugarMessage.alt}
					className="h-20 w-20 shrink-0 object-contain"
				/>
				<SpeechBubble variant="champagne" tail="left">
					<p className="font-extrabold">{sugarMessage.title}</p>
					<p className="mt-1 text-xs font-medium leading-relaxed">
						{sugarMessage.body}
					</p>
				</SpeechBubble>
			</div>

			<div className="mt-5 flex justify-end">
				{hasActiveGoal ? (
					<Button to="/check-in" variant="primary">
						{hasCheckedInToday ? "VIEW CHECK-IN" : "DAILY CHECK-IN"}
					</Button>
				) : (
					<Button to="/start" variant="primary">
						START NEW GOAL
					</Button>
				)}
			</div>
		</LayoutSection>
	);
}

export default CurrentStreak;