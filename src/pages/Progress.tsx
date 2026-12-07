import { Icon } from "@iconify/react";

import PageLayout, { LayoutSection } from "../components/PageLayout";
import ProgressBar from "../components/ProgressBar";
import SpeechBubble from "../components/SpeechBubble";
import Button from "../components/Button";
import GoalCalendar from "../components/GoalCalendar";

import { useProgress } from "../hooks/useProgress";
import type { CravingLevel, DailyCheckIn, MoodLevel } from "../types/tracker";
import {
	calculateJourneyProgress,
	getCurrentWeekCalendar,
} from "../utils/progress";

const MOOD_LABELS: Partial<Record<MoodLevel, string>> & Record<string, string> = {
	great: "Great",
	good: "Good",
	okay: "Okay",
	struggling: "Struggling",
	tough: "Tough",
};

const MOOD_IMAGES: Record<string, string> = {
	great: "/images/excited.png",
	good: "/images/happy_waving.png",
	okay: "/images/peekaboo.png",
	struggling: "/images/sad.png",
	tough: "/images/sad.png",
};

const CRAVING_LABELS: Partial<Record<CravingLevel, string>> & Record<string, string> = {
	none: "None",
	"a-little": "A little",
	"a-lot": "A lot",
	mild: "Mild",
	moderate: "Moderate",
	strong: "Strong",
};

const CRAVING_IMAGES: Record<string, string> = {
	none: "/images/love.png",
	"a-little": "/images/peekaboo.png",
	mild: "/images/peekaboo.png",
	"a-lot": "/images/craving.png",
	moderate: "/images/craving.png",
	strong: "/images/craving.png",
};

interface InsightCardProps {
	imageSrc?: string;
	imageAlt?: string;
	fallbackIcon: string;
	fallbackIconClass: string;
	value: string;
	label: string;
	hasData: boolean;
}

function InsightCard({
	imageSrc,
	imageAlt,
	fallbackIcon,
	fallbackIconClass,
	value,
	label,
	hasData,
}: InsightCardProps) {
	return (
		<div className="flex flex-col items-center rounded-2xl border-2 border-b-4 border-[#CFD4C9] bg-linear-to-b from-white to-[#F2F3EE] px-3 py-4 text-center text-[#24483D] shadow-[inset_0_2px_0_rgba(255,255,255,0.9)]">
			<div className="flex h-14 w-14 items-center justify-center">
				{imageSrc ? (
					<img
						src={imageSrc}
						alt={imageAlt ?? label}
						className="h-14 w-14 object-contain"
					/>
				) : (
					<Icon
						icon={fallbackIcon}
						width={34}
						height={34}
						className={fallbackIconClass}
						aria-hidden="true"
					/>
				)}
			</div>

			{hasData ? (
				<>
					<p className="mt-2 text-lg font-black text-[#24483D]">{value}</p>
					<p className="mt-0.5 text-xs font-bold text-[#5A6660]">{label}</p>
				</>
			) : (
				<p className="mt-2 text-xs font-bold text-[#6A746E]">
					No logged yet
				</p>
			)}
		</div>
	);
}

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
		mostCommonMood: topMood ? (MOOD_LABELS[topMood] ?? topMood) : "",
		mostCommonMoodImage: topMood ? MOOD_IMAGES[topMood] : undefined,
		hasMoodData: Boolean(topMood),
		mostCommonCravings: topCraving
			? (CRAVING_LABELS[topCraving] ?? topCraving)
			: "",
		mostCommonCravingImage: topCraving ? CRAVING_IMAGES[topCraving] : undefined,
		hasCravingData: Boolean(topCraving),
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

	const checkInDateKeys = new Set<string>(
		progress.checkIns
			.filter(
				(checkIn) =>
					checkIn.goalId === activeGoal.id && checkIn.stayedSugarFree,
			)
			.map((checkIn) => checkIn.date),
	);

	const weekDateKeys = new Set(weekDays.map((day) => day.dateKey));
	const {
		mostCommonMood,
		mostCommonMoodImage,
		hasMoodData,
		mostCommonCravings,
		mostCommonCravingImage,
		hasCravingData,
	} = getWeeklyInsights(progress.checkIns, weekDateKeys);

	const remainingDays = Math.max(0, journey.goalDays - journey.completedDays);
	const progressMessage = !journey.hasStarted
		? `Starts at midnight (${journey.startsInHours}h ${journey.startsInMinutes}m left)!`
		: journey.isGoalCompleted
			? "You reached your Sweet Escape goal!"
			: remainingDays === 1
				? "Just 1 day to go. Keep going!"
				: `${remainingDays} days to go. Keep going!`;

	return (
		<PageLayout title={pageTitle}>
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
						label={
							!journey.hasStarted ? "New period starts" : "Current 24h cycle"
						}
						sublabel={
							!journey.hasStarted
								? `Starts in ${journey.startsInHours}h ${journey.startsInMinutes}m (00:00)`
								: journey.isGoalCompleted
									? "Completed"
									: `${journey.hoursLeft}h ${journey.minutesLeft}m left`
						}
						percentage={journey.dailyPercentage}
						variant="light"
					/>
				</div>
			</LayoutSection>

			{/* 2. Calendar & completed days */}
			<LayoutSection label="Calendar" badgeVariant="dark" variant="teal">
				<h2 className="text-lg font-black text-[#24483D]">Completed days</h2>

				<GoalCalendar
					startDate={activeGoal.startDate}
					targetDays={activeGoal.targetDays}
					completedDays={journey.completedDays}
					checkInDateKeys={checkInDateKeys}
				/>
			</LayoutSection>

			{/* 3. Weekly insights */}
			<LayoutSection label="Weekly insights" badgeVariant="amber" variant="sand">
				<h2 className="text-lg font-black text-[#24483D]">
					How you&apos;ve been feeling
				</h2>

				<div className="mt-4 grid grid-cols-2 gap-3">
					<InsightCard
						imageSrc={mostCommonMoodImage}
						imageAlt={`Sugar looking ${mostCommonMood.toLowerCase()}`}
						fallbackIcon="solar:smile-circle-bold"
						fallbackIconClass="text-[#34C712] drop-shadow-[0_2px_0_#115E02]"
						value={mostCommonMood}
						label="Most common mood"
						hasData={hasMoodData}
					/>
					<InsightCard
						imageSrc={mostCommonCravingImage}
						imageAlt={`Sugar for ${mostCommonCravings.toLowerCase()} cravings`}
						fallbackIcon="solar:bolt-bold"
						fallbackIconClass="text-[#D49A32] drop-shadow-[0_2px_0_#9E4E0D]"
						value={mostCommonCravings}
						label="Most common craving"
						hasData={hasCravingData}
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