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
				<h2 className="text-lg font-black text-white">Streak milestones</h2>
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
							className={
								unlocked
									? "flex flex-col items-center rounded-2xl border-2 border-b-4 border-[#115E02] bg-linear-to-b from-[#6EF21D] via-[#34C712] to-[#1FA306] px-3 py-4 text-center text-white shadow-[inset_0_2px_0_rgba(255,255,255,0.55),0_4px_8px_rgba(17,94,2,0.25)]"
									: "flex flex-col items-center rounded-2xl border-2 border-b-4 border-[#CFD4C9] bg-linear-to-b from-white to-[#F2F3EE] px-3 py-4 text-center text-(--color-primary) shadow-[inset_0_2px_0_rgba(255,255,255,0.9)]"
							}
						>
							<AppIcon
								icon={
									unlocked
										? "solar:medal-ribbons-star-bold"
										: "solar:lock-keyhole-minimalistic-bold"
								}
								size={28}
								className={unlocked ? "" : "text-(--color-primary) opacity-45"}
								strongShadow={unlocked}
							/>
							<p
								className={`mt-2 text-lg font-black ${
									unlocked ? "text-white" : "text-(--color-primary)"
								}`}
							>
								{milestone.days}d
							</p>
							<p
								className={`mt-0.5 text-xs font-bold ${
									unlocked ? "text-white/90" : "text-[#5A6660]"
								}`}
							>
								{milestone.label}
							</p>
						</div>
					);
				})}
			</div>
		</LayoutSection>
	);
}

export default StreakMilestones;