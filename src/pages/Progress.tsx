import PageLayout, { LayoutSection } from "../components/PageLayout";
import ProgressBar from "../components/ProgressBar";
import SpeechBubble from "../components/SpeechBubble";
import StatTile from "../components/StatTile";
import Button from "../components/Button";

import { useProgress } from "../hooks/useProgress";
import type { CravingLevel, DailyCheckIn, MoodLevel } from "../types/tracker";
import {
	calculateJourneyProgress,
	getCurrentWeekCalendar,
} from "../utils/progress";

const MOOD_LABELS: Record<MoodLevel, string> = {
	great: "Great",
	good: "Good",
	okay: "Okay",
	tough: "Tough",
};

const CRAVING_LABELS: Record<CravingLevel, string> = {
	none: "None",
	mild: "Mild",
	moderate: "Moderate",
	strong: "Strong",
};

function getMostFrequentValue<T extends string>(items: T[]): T | null {
	if (items.length === 0) return null;

	const counts = new Map<T, number>();
	let bestItem: T = items[0];
	let bestCount = 0;

	for (const item of items) {
		const nextCount = (counts.get(item) ?? 0) + 1;
		counts.set(item, nextCount);
		if (nextCount > bestCount) {
			bestCount = nextCount;
			bestItem = item;
		}
	}

	return bestItem;
}

function getWeeklyInsights(checkIns: DailyCheckIn[], weekDateKeys: Set<string>) {
	const thisWeeksCheckIns = checkIns.filter((item) =>
		weekDateKeys.has(item.date),
	);
	const source = thisWeeksCheckIns.length > 0 ? thisWeeksCheckIns : checkIns;

	const topMood = getMostFrequentValue(source.map((c) => c.mood));
	const topCraving = getMostFrequentValue(source.map((c) => c.craving));

	return {
		mostCommonMood: topMood ? MOOD_LABELS[topMood] : "—",
		mostCommonCravings: topCraving ? CRAVING_LABELS[topCraving] : "—",
	};
}

function Progress() {
	const { progress } = useProgress();
	const activeGoal = progress.activeGoal;

	const pageTitle = (
		<>
			My <span className="text-[#B85414]">Progress</span>
		</>
	);

	if (!activeGoal) {
		return (
			<PageLayout
				title={pageTitle}
				subtitle="Start a new Sweet Escape to begin tracking your progress."
			>
				<LayoutSection label="No active goal" badgeVariant="amber" variant="sand">
					<div className="flex items-center gap-3">
						<img
							src="/images/happy_waving.png"
							alt="Sugar waving hello"
							className="h-24 w-24 shrink-0 object-contain sm:h-28 sm:w-28"
						/>

						<SpeechBubble variant="white" tail="left">
							<p className="font-extrabold">Ready for a fresh start?</p>
							<p className="mt-1 font-medium text-[#566B60]">
								Pick a goal length and we&apos;ll track every day and check-in
								together.
							</p>
						</SpeechBubble>
					</div>

					<div className="mt-6 flex justify-end">
						<Button to="/start" variant="primary">
							START YOUR JOURNEY
						</Button>
					</div>
				</LayoutSection>
			</PageLayout>
		);
	}

	const journey = calculateJourneyProgress(
		activeGoal.startDate,
		activeGoal.targetDays,
	);

	const weekDays = getCurrentWeekCalendar(activeGoal.startDate);
	const completedThisWeek = weekDays.filter((day) => day.isCompleted).length;

	const weekDateKeys = new Set(weekDays.map((day) => day.dateKey));
	const { mostCommonMood, mostCommonCravings } = getWeeklyInsights(
		progress.checkIns,
		weekDateKeys,
	);

	const remainingDays = Math.max(0, journey.goalDays - journey.completedDays);
	const progressMessage = journey.isGoalCompleted
		? "You reached your Sweet Escape goal!"
		: remainingDays === 1
			? "Just 1 day to go. Keep going!"
			: `${remainingDays} days to go. Keep going!`;

	return (
		<PageLayout
			title={pageTitle}
			subtitle="See how far you've come."
		>
			{/* 1. Current goal & dual progress bars */}
			<LayoutSection label="Current goal" badgeVariant="amber" variant="sand">
				<div className="flex flex-wrap items-end justify-between gap-3">
					<div className="shrink-0 pb-4">
						<div className="flex items-baseline gap-2">
							<span className="text-5xl font-black tracking-tight text-[#24483D]">
								{journey.completedDays}
							</span>
							<span className="text-lg font-bold text-[#6A746E]">
								/ {journey.goalDays} days
							</span>
						</div>
					</div>

					<div className="ml-auto flex items-center gap-2">
						<SpeechBubble
							variant="white"
							tail="right"
							className="mb-3 px-3.5 py-2.5"
						>
							<p>{progressMessage}</p>
						</SpeechBubble>

						<img
							src="/images/peekaboo.png"
							alt="Sugar peeking over the divider"
							className="h-20 w-24 shrink-0 object-contain object-bottom sm:h-24 sm:w-28"
						/>
					</div>
				</div>

				<div className="space-y-5 border-t-2 border-[#24483D]/10 pt-5">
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
				<h2 className="text-lg font-black text-[#24483D]">Completed days</h2>
				<p className="mt-1 text-sm text-[#24483D]/80">
					Each day is checked off once you make it past midnight (00:00).
				</p>

				<div className="mt-5 grid grid-cols-7 gap-2 rounded-2xl border-2 border-b-4 border-[#B6CBBF] bg-linear-to-b from-[#FCFBF7] to-[#EFECE2] p-4 shadow-[inset_0_2px_0_rgba(255,255,255,0.95)]">
					{weekDays.map((day) => {
						let circleStyle =
							"border-2 border-[#D2C9B6] bg-[#EAE4D7] text-[#6A746E]";

						if (day.isCompleted) {
							circleStyle =
								"border-2 border-b-[3px] border-[#115E02] bg-linear-to-b from-[#6EF21D] to-[#34C712] text-white shadow-[inset_0_1.5px_0_rgba(255,255,255,0.6)] [text-shadow:0_1.5px_0_#115E02]";
						} else if (day.isToday) {
							circleStyle =
								"border-2 border-b-[3px] border-[#9E4E0D] bg-linear-to-b from-[#FFC482] to-[#F99B45] text-white shadow-[inset_0_1.5px_0_rgba(255,255,255,0.6)] [text-shadow:0_1.5px_0_#9E4E0D]";
						}

						return (
							<div key={day.dateKey} className="flex flex-col items-center gap-2">
								<span className="text-xs font-bold text-[#6A746E]">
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
									className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-black transition-colors ${circleStyle}`}
								>
									{day.isCompleted ? "✓" : "•"}
								</div>
							</div>
						);
					})}
				</div>

				<p className="mt-4 text-sm text-[#24483D]/80">
					<span className="font-bold text-[#24483D]">
						{completedThisWeek}
					</span>{" "}
					{completedThisWeek === 1 ? "day" : "days"} completed this week
				</p>
			</LayoutSection>

			{/* 3. Weekly insights */}
			<LayoutSection label="Weekly insights" badgeVariant="amber" variant="sand">
				<h2 className="text-lg font-black text-[#24483D]">
					How you&apos;ve been feeling
				</h2>

				<div className="mt-4 grid grid-cols-2 gap-3">
					<StatTile
						icon="solar:smile-circle-bold"
						iconColor="text-[#245C48]"
						value={mostCommonMood}
						label="Most common mood"
					/>
					<StatTile
						icon="solar:bolt-bold"
						iconColor="text-[#D49A32]"
						value={mostCommonCravings}
						label="Cravings"
					/>
				</div>
			</LayoutSection>

			{/* 4. Total XP */}
			<LayoutSection label="Total XP" badgeVariant="gold" variant="dark">
				<div>
					<p className="text-4xl font-black text-white">
						{progress.totalXp} XP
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