import { Icon } from "@iconify/react";

import Button from "../components/Button";
import PageLayout, { LayoutSection } from "../components/PageLayout";
import SpeechBubble from "../components/SpeechBubble";
import StatTile from "../components/StatTile";
import { useProgress } from "../hooks/useProgress";

const Home: React.FC = () => {
	const {
		progress,
		hasCheckedInToday,
		currentStreakDays,
	} = useProgress();

	const hasActiveGoal = progress.activeGoal !== null;
	const trimmedName = (progress.profileName ?? "").trim();

	const subtitle = trimmedName
		? `Welcome back, ${trimmedName}!`
		: "Track your sugar-free journey, one day at a time.";

	const streakLabel =
		currentStreakDays === 1 ? "1 day" : `${currentStreakDays} days`;

	return (
		<PageLayout
			title={
				<>
					Sweet <span className="text-[#DF813D]">Escape</span>
				</>
			}
			subtitle={subtitle}
		>
			{/* Section 1: Current streak */}
			<LayoutSection label="Current streak" badgeVariant="teal" variant="dark">
				<div className="flex items-center justify-between gap-4">
					<div>
						<p className="text-sm font-medium text-white/80">
							{hasActiveGoal ? "Active streak" : "No active streak"}
						</p>
						<p className="mt-1 text-3xl font-bold text-white">
							{streakLabel}
						</p>
						{hasActiveGoal && progress.activeGoal && (
							<p className="mt-1 text-xs font-medium text-white/80">
								Goal: {progress.activeGoal.targetDays} sugar-free days
							</p>
						)}
					</div>

					<Icon
						icon="solar:fire-bold"
						width={38}
						height={38}
						className="shrink-0 text-[#F4A261] drop-shadow-[0_2px_0_#9E4E0D]"
						aria-hidden="true"
					/>
				</div>
			</LayoutSection>

			{/* Section 2: Daily check-in / Start CTA */}
			<LayoutSection label="Daily check-in" badgeVariant="teal" variant="dark">
				{!hasActiveGoal ? (
					<>
						<h2 className="text-lg font-bold text-white">
							Ready to begin?
						</h2>
						<p className="mt-1.5 text-sm leading-6 text-white/80">
							Set your sugar-free goal period to start tracking your progress
							and earning XP.
						</p>

						<div className="mt-5 flex justify-end">
							<Button to="/start" variant="primary">
								START
							</Button>
						</div>
					</>
				) : !hasCheckedInToday ? (
					<>
						<h2 className="text-lg font-bold text-white">
							How did today go?
						</h2>
						<p className="mt-1.5 text-sm leading-6 text-white/80">
							Log your mood and cravings for today to earn +10 XP and keep
							your momentum going.
						</p>

						<div className="mt-5 flex justify-end">
							<Button to="/check-in" variant="primary">
								CHECK IN
							</Button>
						</div>
					</>
				) : (
					<>
						<h2 className="text-lg font-bold text-white">
							Today&apos;s check-in is complete!
						</h2>
						<p className="mt-1.5 text-sm leading-6 text-white/80">
							Great work showing up today. Need to adjust something? You can
							update today&apos;s check-in anytime before midnight.
						</p>

						<div className="mt-5 flex justify-end">
							<Button to="/check-in?edit=true" variant="primary">
								UPDATE CHECK-IN
							</Button>
						</div>
					</>
				)}
			</LayoutSection>

			{/* Section 3: Today's progress */}
			<LayoutSection label="Today's progress" badgeVariant="teal" variant="dark">
				<h2 className="text-lg font-bold text-white">Keep going!</h2>
				<p className="mt-1 text-sm text-white/80">
					Every small step makes a difference.
				</p>

				<div className="mt-5 grid grid-cols-3 gap-3">
					<StatTile
						icon={
							hasCheckedInToday
								? "solar:check-circle-bold"
								: "solar:clock-circle-bold"
						}
						iconColor={
							hasCheckedInToday ? "text-[#34C712]" : "text-[#F4A261]"
						}
						iconShadow={
							hasCheckedInToday
								? "drop-shadow-[0_2px_0_#115E02]"
								: "drop-shadow-[0_2px_0_#9E4E0D]"
						}
						overlayIcon={
							hasCheckedInToday ? "material-symbols:check-rounded" : undefined
						}
						value={hasCheckedInToday ? "Done" : "Pending"}
						label="Check-in"
						variant="cream"
					/>
					<StatTile
						icon="solar:fire-bold"
						iconColor="text-[#F4A261]"
						iconShadow="drop-shadow-[0_2px_0_#9E4E0D]"
						value={currentStreakDays}
						label="Streak days"
						variant="cream"
					/>
					<StatTile
						icon="solar:stars-bold"
						iconColor="text-[#D49A32]"
						iconShadow="drop-shadow-[0_2px_0_#9E4E0D]"
						value={progress.totalXp}
						label="Total XP"
						variant="cream"
					/>
				</div>
			</LayoutSection>

			{/* Section 4: Sugar Coach */}
			<LayoutSection
				label="Your little coach"
				badgeVariant="teal"
				variant="dark"
			>
				<div className="flex items-center gap-3">
					<img
						src="/images/sugar-coach.webp"
						alt="Sugar, your Sugar Escape cat coach"
						className="h-28 w-28 shrink-0 object-contain sm:h-32 sm:w-32"
					/>

					<SpeechBubble variant="amber" tail="left" className="max-w-md flex-1">
						<p className="font-extrabold">
							Hey, I&apos;m Sugar!
						</p>
						<p className="mt-1">
							Having a craving? Don&apos;t eat it, share it with me!
						</p>
						<p className="mt-2 font-extrabold">
							Let&apos;s beat those cravings!
						</p>
					</SpeechBubble>
				</div>
			</LayoutSection>
		</PageLayout>
	);
};

export default Home;