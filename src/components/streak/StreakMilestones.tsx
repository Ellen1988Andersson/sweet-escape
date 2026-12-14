import { LayoutSection } from "../PageLayout";
import AppIcon from "../AppIcon";
import { MILESTONES, type Milestone } from "../../constants/streakOptions";
import { formatDays } from "../../utils/formatPlural";

interface StreakMilestonesProps {
	effectiveBestStreak: number;
	nextMilestone: Milestone | null;
	daysToNextMilestone: number;
}

function StreakMilestones({
	effectiveBestStreak,
	nextMilestone,
	daysToNextMilestone,
}: StreakMilestonesProps) {
	return (
		<LayoutSection
			label="Your milestones"
			badgeVariant="champagne"
			variant="emeraldInk"
		>
			<div className="flex flex-wrap items-baseline justify-between gap-2">
				<h2 className="text-lg font-black text-(--color-badge)">
					Streak milestones
				</h2>
				<p className="text-xs font-bold text-(--color-badge)">
					{nextMilestone
						? `${formatDays(daysToNextMilestone)} to ${nextMilestone.days}d`
						: "All unlocked!"}
				</p>
			</div>

			<div className="mt-4 grid grid-cols-3 gap-3">
				{MILESTONES.map((milestone) => {
					const unlocked = effectiveBestStreak >= milestone.days;

					return (
						<div
							key={milestone.days}
							className={`flex h-full flex-col items-center justify-between rounded-2xl border-2 border-b-4 px-3 py-4 text-center transition-all ${
								unlocked
									? "border-(--color-primary-dark) bg-(--color-badge) text-(--color-badge-text) shadow-(--color-shadow)"
									: "border-(--color-badge)/15 bg-(--color-primary-light)/50 text-(--color-badge)/45"
							}`}
						>
							<AppIcon
								icon={
									unlocked
										? "solar:medal-ribbons-star-bold"
										: "solar:lock-keyhole-minimalistic-bold"
								}
								size={30}
								className={
									unlocked
										? "text-(--color-icon)!"
										: "text-(--color-badge)/40!"
								}
								strongShadow={unlocked}
							/>

							<div className="mt-2">
								<p className="text-lg font-black leading-none">
									{milestone.days}d
								</p>
								<p
									className={`mt-1 text-xs font-bold ${
										unlocked
											? "text-(--color-badge-text)/80"
											: "text-(--color-badge)/45"
									}`}
								>
									{milestone.label}
								</p>
							</div>

							<div className="mt-2.5 flex min-h-5 items-center justify-center">
								{unlocked ? (
									<span className="inline-flex items-center gap-1 rounded-full bg-(--color-primary) px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-(--color-badge)">
										<AppIcon
											icon="solar:check-circle-bold"
											size={11}
											className="text-(--color-accent)! drop-shadow-none!"
										/>
										Unlocked
									</span>
								) : (
									<span className="text-[10px] font-bold uppercase tracking-wider text-(--color-badge)/35">
										Locked
									</span>
								)}
							</div>
						</div>
					);
				})}
			</div>
		</LayoutSection>
	);
}

export default StreakMilestones;