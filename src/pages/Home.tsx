import Button from "../components/Button";
import PageLayout, { LayoutSection } from "../components/PageLayout";
import SpeechBubble from "../components/SpeechBubble";
import StatTile from "../components/StatTile";
import SugarSOS from "../components/SugarSOS";
import { useProgress } from "../hooks/useProgress";

const Home: React.FC = () => {
	const {
		progress,
		hasCheckedInToday,
		currentStreakDays,
	} = useProgress();

	const hasActiveGoal = progress.activeGoal !== null;
	const trimmedName = (progress.profileName ?? "").trim();

	const pageTitle = trimmedName
		? `${trimmedName}'s Sweet Escape`
		: "Sweet Escape";

	const coachContent = !hasActiveGoal
		? {
				image: "/images/sugar-coach.webp",
				alt: "Sugar, your Sweet Escape cat coach",
				heading: "Hi, I'm Sugar!",
				body: "I'm here for the wins, the cravings and the tough days. We'll crush those sugar urges, stack up victories and make sugar regret showing up. Let's go!",
			}
		: !hasCheckedInToday
			? {
					image: "/images/determined.png",
					alt: "Sugar cheering you on",
					heading: "Hey! Don't ghost your goals!",
					body: "Sugar won't defeat itself. Log today's check-in, claim your +10 XP and show those cravings who's boss!",
				}
			: {
					image: "/images/celebrating.png",
					alt: "Sugar celebrating your progress",
					heading: "Look at you, making moves!",
					body: "Check-in done, promise kept! Now go enjoy your sugar-free day. And if cravings come knocking, you know where to find me!",
				};

	return (
		<PageLayout title={pageTitle}>
			{/* Section 1: Daily check-in / Start CTA */}
			<LayoutSection
				label={hasActiveGoal ? "Daily check-in" : "Your fresh start"}
				badgeVariant="champagne"
				variant="emeraldInk"
			>
				{!hasActiveGoal ? (
					<>
						<h2 className="text-lg font-bold text-(--color-bg-light)">
							Ready to begin?
						</h2>
						<p className="mt-1.5 text-sm leading-6 text-(--color-bg-light)/80">
							Choose a sugar-free goal to start tracking your progress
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
						<h2 className="text-lg font-bold text-(--color-bg-light)">
							How did today go?
						</h2>
						<p className="mt-1.5 text-sm leading-6 text-(--color-bg-light)/80">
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
						<h2 className="text-lg font-bold text-(--color-bg-light)">
							Today&apos;s check-in is complete!
						</h2>
						<p className="mt-1.5 text-sm leading-6 text-(--color-bg-light)/80">
							Need to adjust something? You can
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

			{/* Section 2: Today's progress */}
			{hasActiveGoal && (
				<LayoutSection
					label="Today's progress"
					badgeVariant="champagne"
					variant="emeraldInk"
				>
					<div className="mt-5 grid grid-cols-3 gap-3">
						<StatTile
							icon={
								hasCheckedInToday
									? "fa6-solid:check"
									: "solar:clock-circle-bold"
							}
							value={hasCheckedInToday ? "Done" : "Pending"}
							label="Check-in"
							variant="cream"
						/>
						<StatTile
							icon="solar:fire-bold"
							value={currentStreakDays}
							label="Streak days"
							variant="cream"
						/>
						<StatTile
							icon="solar:stars-bold"
							value={progress.totalXp}
							label="Total XP"
							variant="cream"
						/>
					</div>
				</LayoutSection>
			)}

			{/* Section 3: Sugar Coach */}
			<LayoutSection
				label="Your little coach"
				badgeVariant="champagne"
				variant="emeraldInk"
			>
				<div className="flex items-center gap-3">
					<img
						src={coachContent.image}
						alt={coachContent.alt}
						className="h-28 w-28 shrink-0 object-contain sm:h-32 sm:w-32"
					/>

					<SpeechBubble
						variant="champagne"
						tail="left"
						className="max-w-md flex-1"
					>
						<p className="font-extrabold">{coachContent.heading}</p>
						<p className="mt-1">{coachContent.body}</p>
					</SpeechBubble>
				</div>

				{hasActiveGoal && (
					<div className="mt-4 flex justify-end">
						<SugarSOS />
					</div>
				)}
			</LayoutSection>
		</PageLayout>
	);
};

export default Home;