import PageLayout, { LayoutSection } from "../components/PageLayout";
import SpeechBubble from "../components/SpeechBubble";
import Button from "../components/Button";
import AppIcon from "../components/AppIcon";
import { useProgress } from "../hooks/useProgress";
import type { SugarFreeGoal } from "../types/tracker";
import { calculateJourneyProgress } from "../utils/progress";

const MILESTONES: Array<{ days: number; label: string }> = [
	{ days: 7, label: "One week" },
	{ days: 14, label: "Two weeks" },
	{ days: 30, label: "One month" },
	{ days: 60, label: "Two months" },
	{ days: 90, label: "Three months" },
	{ days: 365, label: "One year" },
];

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

function Streak() {
	const {
		progress,
		currentStreakDays,
		effectiveBestStreak,
		hasCheckedInToday,
	} = useProgress();

	const activeGoal = progress.activeGoal;
	const hasActiveGoal = activeGoal !== null;

	const streakLabel =
		currentStreakDays === 1 ? "1 day" : `${currentStreakDays} days`;
	const bestStreakLabel =
		effectiveBestStreak === 1 ? "1 day" : `${effectiveBestStreak} days`;

	const isMatchingRecord =
		hasActiveGoal &&
		currentStreakDays > 0 &&
		currentStreakDays >= effectiveBestStreak;

	const daysToBeatRecord = Math.max(
		0,
		effectiveBestStreak + 1 - currentStreakDays,
	);

	const nextMilestone =
		MILESTONES.find((m) => effectiveBestStreak < m.days) ?? null;
	const daysToNextMilestone = nextMilestone
		? Math.max(1, nextMilestone.days - effectiveBestStreak)
		: 0;

	const sugarMessage = !hasActiveGoal
		? {
				image: "/images/excited.png",
				alt: "Sugar excited about starting a new streak",
				title: "Ready for a fresh streak?",
				body: "Start a new sugar-free goal whenever you're ready and build momentum one day at a time.",
			}
		: currentStreakDays === 0
			? {
					image: "/images/determined.png",
					alt: "Sugar looking determined",
					title: "Day one energy!",
					body: hasCheckedInToday
						? "You checked in today. Keep going past midnight to lock in your first streak day!"
						: "Complete today's check-in to stay on track and kick off your streak.",
				}
			: isMatchingRecord
				? {
						image: "/images/celebrating.png",
						alt: "Sugar celebrating your personal record",
						title: "New personal record!",
						body: `You're at ${streakLabel} — your longest sugar-free run yet. Keep it rolling!`,
					}
				: {
						image: "/images/confident.png",
						alt: "Sugar looking confident about your streak",
						title: `${streakLabel} strong!`,
						body: "Consistency beats perfection. Every day past midnight adds to your streak.",
					};

	return (
		<PageLayout title={<span className="text-(--color-heading)">My Streak</span>}>
			<LayoutSection
				label="Current streak"
				badgeVariant="champagne"
				variant="emeraldInk"
			>
				<div className="flex items-start justify-between gap-4">
					<div>
						<h2 className="text-3xl font-black tracking-tight text-white">
							{streakLabel}
						</h2>
						{hasActiveGoal && activeGoal && (
							<p className="mt-1 text-sm font-semibold text-white/80">
								Goal target: {activeGoal.targetDays} sugar-free days
							</p>
						)}
					</div>

					<AppIcon icon="solar:fire-bold" size={38} strongShadow />
				</div>

				<div className="mt-5 flex items-center gap-3 border-t-2 border-white/15 pt-4">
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

			<LayoutSection
				label="Best streak"
				badgeVariant="champagne"
				variant="emeraldInk"
			>
				<div className="flex items-center justify-between gap-4">
					<div>
						<h2 className="text-3xl font-black tracking-tight text-white">
							{bestStreakLabel}
						</h2>
						<p className="mt-1 text-sm font-semibold text-white/80">
							{effectiveBestStreak === 0
								? "Complete your first day to set a record."
								: isMatchingRecord
									? "You're matching your all-time best right now!"
									: hasActiveGoal
										? `${daysToBeatRecord} ${daysToBeatRecord === 1 ? "day" : "days"} away from beating your record.`
										: "Your longest sugar-free run so far. Can you beat it?"}
						</p>
					</div>

					<AppIcon icon="solar:cup-star-bold" size={36} strongShadow />
				</div>
			</LayoutSection>

			<LayoutSection
				label="Your milestones"
				badgeVariant="champagne"
				variant="emeraldInk"
			>
				<div className="flex flex-wrap items-baseline justify-between gap-2">
					<h2 className="text-lg font-black text-white">Streak milestones</h2>
					<p className="text-xs font-bold text-(--color-badge)">
						{nextMilestone
							? `${daysToNextMilestone} ${daysToNextMilestone === 1 ? "day" : "days"} to ${nextMilestone.days}d`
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
									className={
										unlocked ? "" : "text-(--color-primary) opacity-45"
									}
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

			<LayoutSection
				label="Previous streaks"
				badgeVariant="champagne"
				variant="emeraldInk"
			>
				{progress.pastGoals.length === 0 ? (
					<div className="rounded-2xl border-2 border-b-4 border-(--color-primary-dark) bg-(--color-badge) px-4 py-4 text-center text-(--color-badge-text) shadow-[inset_0_2px_0_rgba(255,255,255,0.45)]">
						<p className="text-sm font-black">No previous goals yet</p>
						<p className="mt-1 text-xs font-semibold text-(--color-badge-text)/85">
							Completed or ended goals will appear here with their streak length.
						</p>
					</div>
				) : (
					<div className="space-y-3">
						{progress.pastGoals.map((goal) => {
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
		</PageLayout>
	);
}

export default Streak;