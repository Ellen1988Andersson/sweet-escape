import PageLayout from "../components/PageLayout";
import CurrentStreak from "../components/streak/CurrentStreak";
import BestStreak from "../components/streak/BestStreak";
import StreakMilestones from "../components/streak/StreakMilestones";
import PreviousStreaks from "../components/streak/PreviousStreaks";

import { useProgress } from "../hooks/useProgress";
import { formatDays } from "../utils/formatPlural";

function Streak() {
	const {
		progress,
		currentStreakDays,
		effectiveBestStreak,
		hasCheckedInToday,
	} = useProgress();

	const activeGoal = progress.activeGoal;
	const hasActiveGoal = activeGoal !== null;

	const streakLabel = formatDays(currentStreakDays);
	const bestStreakLabel = formatDays(effectiveBestStreak);

	const isMatchingRecord =
		hasActiveGoal &&
		currentStreakDays > 0 &&
		currentStreakDays >= effectiveBestStreak;

	const daysToBeatRecord = Math.max(
		0,
		effectiveBestStreak + 1 - currentStreakDays,
	);

	const sugarMessage = !hasActiveGoal
		? {
				image: "/images/excited.png",
				alt: "Sugar excited about starting a new streak",
				title: "Ready to start again?",
				body: "Set a new sugar-free goal whenever you're ready. Every fresh start is a chance to make a change.",
			}
		: currentStreakDays === 0
			? {
					image: "/images/determined.png",
					alt: "Sugar looking determined",
					title: "Your first day starts now!",
					body: hasCheckedInToday
						? "You've checked in for today. Stay on track and your first streak day will soon be added!"
						: "Complete today's check-in and take the first step towards your goal.",
				}
			: isMatchingRecord
				? {
						image: "/images/celebrating.png",
						alt: "Sugar celebrating your personal record",
						title: "A new personal best!",
						body: `You've reached ${streakLabel}. That's your longest sugar-free streak so far!`,
					}
				: {
						image: "/images/confident.png",
						alt: "Sugar looking confident about your streak",
						title: `${streakLabel} sugar-free`,
						body: "You're building consistency one day at a time. Keep your goal in sight and focus on today.",
					};

	return (
		<PageLayout title="My Streak">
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

			<StreakMilestones effectiveBestStreak={effectiveBestStreak} />

			<PreviousStreaks pastGoals={progress.pastGoals} />
		</PageLayout>
	);
}

export default Streak;