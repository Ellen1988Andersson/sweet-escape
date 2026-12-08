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
		<div className="flex flex-col items-center rounded-2xl border-2 border-b-4 border-[#011D23] bg-[#8FFFE0] px-3 py-4 text-center text-[#03313A] shadow-[inset_0_2px_0_rgba(255,255,255,0.75)]">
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
					<p className="mt-2 text-lg font-black text-[#03313A]">{value}</p>
					<p className="mt-0.5 text-xs font-bold text-[#03313A]/80">{label}</p>
				</>
			) : (
				<p className="mt-2 text-xs font-bold text-[#03313A]/75">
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

	const pageTitle = <span className="text-[#03313A]">My Progress</span>;

	if (!activeGoal) {
		return (
			<PageLayout title={pageTitle}>
				<LayoutSection
					label="No active goal"
					badgeVariant="aquaFoam"
					variant="cyberTeal"
				>
					<div className="flex items-center gap-3">
						<img
							src="/images/happy_waving.png"
							alt="Sugar waving hello"
							className="h-24 w-24 shrink-0 object-contain sm:h-28 sm:w-28"
						/>

						<SpeechBubble variant="aquaFoam" tail="left">
							<p className="font-extrabold">Ready for a fresh start?</p>
							<p className="mt-1">
								Pick a goal length and we&apos;ll track every day and check-in
								together.
							</p>
						</SpeechBubble>
					</div>

					<div className="mt-6 flex justify-end">
						<Button to="/start" variant="primary">
							Let's go!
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
			<LayoutSection
				label="Current goal"
				badgeVariant="aquaFoam"
				variant="cyberTeal"
			>
				<h2 className="text-lg font-black text-white">
					{journey.completedDays} / {journey.goalDays} days
				</h2>

				<div className="mt-2 flex items-end justify-end gap-2">
					<div className="mb-3">
						<SpeechBubble variant="aquaFoam" tail="right">
							<p>{progressMessage}</p>
						</SpeechBubble>
					</div>

					<img
						src="/images/peekaboo.png"
						alt="Sugar peeking over the divider"
						className="h-20 w-24 shrink-0 object-contain object-bottom sm:h-24 sm:w-28"
					/>
				</div>

				<div className="space-y-5 border-t-2 border-white/15 pt-5">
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
			<LayoutSection
				label="Calendar"
				badgeVariant="aquaFoam"
				variant="cyberTeal"
			>
				<h2 className="text-lg font-black text-white">Completed days</h2>

				<GoalCalendar
					startDate={activeGoal.startDate}
					targetDays={activeGoal.targetDays}
					completedDays={journey.completedDays}
					checkInDateKeys={checkInDateKeys}
				/>
			</LayoutSection>

			{/* 3. Weekly insights */}
			<LayoutSection
				label="Weekly insights"
				badgeVariant="aquaFoam"
				variant="cyberTeal"
			>
				<h2 className="text-lg font-black text-white">
					How you&apos;ve been feeling
				</h2>

				<div className="mt-4 grid grid-cols-2 gap-3">
					<InsightCard
						imageSrc={mostCommonMoodImage}
						imageAlt={`Sugar looking ${mostCommonMood.toLowerCase()}`}
						fallbackIcon="solar:smile-circle-bold"
						fallbackIconClass="text-[#03313A]"
						value={mostCommonMood}
						label="Most common mood"
						hasData={hasMoodData}
					/>
					<InsightCard
						imageSrc={mostCommonCravingImage}
						imageAlt={`Sugar for ${mostCommonCravings.toLowerCase()} cravings`}
						fallbackIcon="solar:bolt-bold"
						fallbackIconClass="text-[#03313A]"
						value={mostCommonCravings}
						label="Most common craving"
						hasData={hasCravingData}
					/>
				</div>
			</LayoutSection>

			{/* 4. Total XP */}
			<LayoutSection
				label="Total XP"
				badgeVariant="aquaFoam"
				variant="cyberTeal"
			>
				<div>
					<p className="text-4xl font-black text-[#8FFFE0]">
						{progress.totalXp} XP
					</p>
					<p className="mt-2 text-sm text-white/80">
						Earn 10 XP for every daily check-in.
					</p>
				</div>
			</LayoutSection>
		</PageLayout>
	);
}

export default Progress;