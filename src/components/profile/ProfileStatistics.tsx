import { LayoutSection } from "../PageLayout";
import StatTile from "../StatTile";

interface ProfileStatisticsProps {
	effectiveBestStreak: number;
	currentStreakDays: number;
	totalCheckInsCount: number;
	completedGoalsCount: number;
}

function ProfileStatistics({
	effectiveBestStreak,
	currentStreakDays,
	totalCheckInsCount,
	completedGoalsCount,
}: ProfileStatisticsProps) {
	return (
		<LayoutSection
			label="Statistics"
			badgeVariant="champagne"
			variant="emeraldInk"
		>
			<div className="mt-4 grid grid-cols-2 gap-3">
				<StatTile
					icon="solar:cup-star-bold"
					value={effectiveBestStreak}
					label="Best streak (days)"
					variant="cream"
				/>

				<StatTile
					icon="solar:fire-bold"
					value={currentStreakDays}
					label="Current streak"
					variant="cream"
				/>

				<StatTile
					icon="solar:check-circle-bold"
					value={totalCheckInsCount}
					label="Total check-ins"
					variant="cream"
				/>

				<StatTile
					icon="solar:medal-ribbons-star-bold"
					value={completedGoalsCount}
					label="Completed goals"
					variant="cream"
				/>
			</div>
		</LayoutSection>
	);
}

export default ProfileStatistics;