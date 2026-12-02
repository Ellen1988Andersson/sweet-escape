import PageLayout, { LayoutSection } from "../components/PageLayout";
import ProgressBar from "../components/ProgressBar";
import StatTile from "../components/StatTile";
import Button from "../components/Button";

import {
	calculateJourneyProgress,
	getCurrentWeekCalendar,
} from "../utils/progress";

// Temporary mock data until state & localStorage context is connected in next step
const MOCK_ACTIVE_GOAL = {
	startDate: new Date(
		Date.now() - 18 * 24 * 60 * 60 * 1000 - 13 * 60 * 60 * 1000,
	).toISOString(),
	goalDays: 180,
	totalXP: 140,
	mostCommonMood: "Good",
	mostCommonCravings: "A little",
};

function Progress() {
	const hasActiveGoal = Boolean(MOCK_ACTIVE_GOAL);

	if (!hasActiveGoal) {
		return (
			<PageLayout
				title="Your Progress"
				subtitle="Start a new Sweet Escape to begin tracking your progress."
			>
				<LayoutSection label="No active goal" badgeVariant="amber" variant="sand">
					<p className="text-sm leading-6 text-[#566B60]">
						You haven&apos;t started a sugar-free goal yet. Choose your target
						period to start tracking your daily cycles and overall progress.
					</p>

					<div className="mt-6 flex justify-end">
						<Button to="/start" variant="primary">
							Start your journey
						</Button>
					</div>
				</LayoutSection>
			</PageLayout>
		);
	}

	const journey = calculateJourneyProgress(
		MOCK_ACTIVE_GOAL.startDate,
		MOCK_ACTIVE_GOAL.goalDays,
	);

	const weekDays = getCurrentWeekCalendar(MOCK_ACTIVE_GOAL.startDate);
	const completedThisWeek = weekDays.filter((day) => day.isCompleted).length;

	const remainingDays = Math.max(0, journey.goalDays - journey.completedDays);
	const progressMessage = journey.isGoalCompleted
		? "You reached your Sweet Escape goal!"
		: remainingDays === 1
			? "Just 1 day to go. Keep going!"
			: `${remainingDays} days to go. Keep going!`;

	return (
		<PageLayout
			title="Your Progress"
			subtitle="See how far you've come."
		>
			{/* 1. Current goal & dual progress bars */}
			<LayoutSection label="Current goal" badgeVariant="amber" variant="sand">
				<div>
					<div className="flex items-baseline gap-2">
						<span className="text-5xl font-bold tracking-tight text-[#24483D]">
							{journey.completedDays}
						</span>
						<span className="text-lg font-medium text-[#6A746E]">
							/ {journey.goalDays} days
						</span>
					</div>
					<p className="mt-2 text-sm text-[#566B60]">{progressMessage}</p>
				</div>

				<div className="mt-6 space-y-5 border-t border-[#24483D]/10 pt-5">
					<ProgressBar
						label="Goal progress"
						sublabel={`${journey.completedDays} / ${journey.goalDays} days`}
						percentage={journey.goalPercentage}
						variant="light"
					/>

					<ProgressBar
						label="Current 24h cycle"
						sublabel={
							journey.isGoalCompleted
								? "Completed"
								: `${journey.hoursLeft}h ${journey.minutesLeft}m left`
						}
						percentage={journey.dailyPercentage}
						variant="light"
					/>
				</div>
			</LayoutSection>

			{/* 2. This week (completed at 00:00 local midnight) */}
			<LayoutSection label="This week" badgeVariant="dark" variant="teal">
				<h2 className="text-lg font-bold text-[#24483D]">Completed days</h2>
				<p className="mt-1 text-sm text-[#24483D]/80">
					Each day is checked off once you make it past midnight (00:00).
				</p>

				<div className="mt-5 grid grid-cols-7 gap-2 rounded-2xl border border-[#CFE0D6] bg-[#F7F5EF] p-4">
					{weekDays.map((day) => {
						let circleStyle = "bg-[#EAE4D7] text-[#6A746E]";

						if (day.isCompleted) {
							circleStyle = "bg-[#24483D] text-white";
						} else if (day.isToday) {
							circleStyle = "bg-[#F4A261] text-[#24483D]";
						}

						return (
							<div key={day.dateKey} className="flex flex-col items-center gap-2">
								<span className="text-xs font-medium text-[#6A746E]">
									{day.label}
								</span>
								<div
									aria-label={`${day.label}: ${
										day.isCompleted
											? "Completed"
											: day.isToday
												? "In progress today"
												: "Upcoming"
									}`}
									className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold transition-colors ${circleStyle}`}
								>
									{day.isCompleted ? "✓" : "•"}
								</div>
							</div>
						);
					})}
				</div>

				<p className="mt-4 text-sm text-[#24483D]/80">
					<span className="font-semibold text-[#24483D]">
						{completedThisWeek}
					</span>{" "}
					{completedThisWeek === 1 ? "day" : "days"} completed this week
				</p>
			</LayoutSection>

			{/* 3. Weekly insights */}
			<LayoutSection label="Weekly insights" badgeVariant="amber" variant="sand">
				<h2 className="text-lg font-bold text-[#24483D]">
					How you&apos;ve been feeling
				</h2>

				<div className="mt-4 grid grid-cols-2 gap-3">
					<StatTile
						icon="solar:smile-circle-bold"
						iconColor="text-[#245C48]"
						value={MOCK_ACTIVE_GOAL.mostCommonMood}
						label="Most common mood"
					/>
					<StatTile
						icon="solar:bolt-bold"
						iconColor="text-[#D49A32]"
						value={MOCK_ACTIVE_GOAL.mostCommonCravings}
						label="Cravings"
					/>
				</div>
			</LayoutSection>

			{/* 4. Total XP */}
			<LayoutSection label="Total XP" badgeVariant="gold" variant="dark">
				<div>
					<p className="text-4xl font-bold text-white">
						{MOCK_ACTIVE_GOAL.totalXP} XP
					</p>
					<p className="mt-2 text-sm text-white/75">
						Earn 10 XP for every daily check-in.
					</p>
				</div>
			</LayoutSection>
		</PageLayout>
	);
}

export default Progress;