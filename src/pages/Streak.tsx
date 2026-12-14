import PageLayout from "../components/PageLayout";
import CurrentStreak from "../components/streak/CurrentStreak";
import BestStreak from "../components/streak/BestStreak";
import StreakMilestones from "../components/streak/StreakMilestones";
import PreviousStreaks from "../components/streak/PreviousStreaks";

import { MILESTONES } from "../constants/streakOptions";
import { useProgress } from "../hooks/useProgress";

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
			<CurrentStreak
				currentStreakDays={currentStreakDays}
				streakLabel={streakLabel}
				activeGoal={activeGoal}
				hasActiveGoal={hasActiveGoal}
				hasCheckedInToday={hasCheckedInToday}
				sugarMessage={sugarMessage}
			/>

			<BestStreak
				bestStreakLabel={bestStreakLabel}
				effectiveBestStreak={effectiveBestStreak}
				isMatchingRecord={isMatchingRecord}
				daysToBeatRecord={daysToBeatRecord}
				hasActiveGoal={hasActiveGoal}
			/>

			<StreakMilestones
				effectiveBestStreak={effectiveBestStreak}
				nextMilestone={nextMilestone}
				daysToNextMilestone={daysToNextMilestone}
			/>

			<PreviousStreaks pastGoals={progress.pastGoals} />
		</PageLayout>
	);
}

export default Streak;