import { motion } from "motion/react";

import PageLayout, { LayoutSection } from "../PageLayout";
import Button from "../Button";
import SpeechBubble from "../SpeechBubble";
import { formatDays } from "../../utils/formatPlural";

interface CheckInCompleteProps {
	wasBroken: boolean;
	wasUpdated?: boolean;
	xpEarned: number;
	displayedStreak: number;
	effectiveBestStreak: number;
	totalXp: number;
}

function CheckInComplete({
	wasBroken,
	wasUpdated = false,
	xpEarned,
	displayedStreak,
	effectiveBestStreak,
	totalXp,
}: CheckInCompleteProps) {
	const isAlreadyClaimed = xpEarned === 0;

	return (
		<motion.div
			initial={{ opacity: 0, y: 12 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.35 }}
		>
			<PageLayout
				title={
					wasUpdated ? (
						<>
							Check-In <span className="text-(--color-heading)">Updated!</span>
						</>
					) : (
						<>
							Check-In <span className="text-(--color-heading)">Complete!</span>
						</>
					)
				}
				subtitle={
					wasBroken
						? "Your previous streak has been saved in your progress history."
						: undefined
				}
			>
				<LayoutSection
					label="Today's check-in"
					badgeVariant="champagne"
					variant="emeraldInk"
				>
					<div className="grid grid-cols-2 gap-3">
						<div className="rounded-2xl border-2 border-b-4 border-(--color-primary-dark) bg-(--color-badge) p-4 text-(--color-badge-text) shadow-[inset_0_2px_0_rgba(255,255,255,0.45)]">
							<p className="text-[11px] font-black uppercase tracking-wider text-(--color-badge-text)/75">
								{wasBroken ? "Previous streak" : "Current streak"}
							</p>
							<p className="mt-1.5 text-3xl font-black leading-none">
								{formatDays(displayedStreak)}
							</p>
							<p className="mt-1.5 text-xs font-semibold text-(--color-badge-text)/80">
								Best streak: {formatDays(effectiveBestStreak)}
							</p>
						</div>

						<div className="rounded-2xl border-2 border-b-4 border-(--color-primary-dark) bg-(--color-badge) p-4 text-(--color-badge-text) shadow-[inset_0_2px_0_rgba(255,255,255,0.45)]">
							<p className="text-[11px] font-black uppercase tracking-wider text-(--color-badge-text)/75">
								{isAlreadyClaimed
									? "Total XP"
									: wasBroken
										? "Check-in logged"
										: "Today's reward"}
							</p>
							<p className="mt-1.5 text-3xl font-black leading-none text-(--color-badge-text)">
								{isAlreadyClaimed ? `${totalXp} XP` : `+${xpEarned} XP`}
							</p>
							<p className="mt-1.5 text-xs font-semibold text-(--color-badge-text)/80">
								{isAlreadyClaimed
									? "Today's +10 XP already added"
									: `Total: ${totalXp} XP`}
							</p>
						</div>
					</div>

					<div className="mt-6 flex flex-col items-center text-center">
						<SpeechBubble
							variant="champagne"
							tail="bottom"
							className="w-full max-w-md text-center"
						>
							<p className="font-extrabold">
								{wasBroken
									? "One tough day doesn't erase your progress."
									: wasUpdated
										? "Today's check-in has been updated!"
										: "Woohoo! Nice work showing up for yourself today."}
							</p>
							<p className="mt-1">
								{wasBroken
									? "Every reset is a fresh start, not a failure. Start a new period whenever you're ready!"
									: wasUpdated
										? "Your log is up to date. Keep going one day at a time!"
										: "You're doing great. Keep it up! One day at a time."}
							</p>
						</SpeechBubble>

						<motion.img
							src={wasBroken ? "/images/sad.png" : "/images/celebrating.png"}
							alt={wasBroken ? "Sugar comforting you" : "Sugar celebrating"}
							initial={{ scale: 0.85, opacity: 0 }}
							animate={{ scale: 1, opacity: 1 }}
							transition={{ type: "spring", stiffness: 220, damping: 16 }}
							className="mt-3 h-28 w-28 object-contain sm:h-32 sm:w-32"
						/>
					</div>

					<div className="mt-6 flex justify-end">
						{wasBroken ? (
							<Button to="/start" variant="primary">
								START NEW GOAL
							</Button>
						) : (
							<Button to="/" variant="primary">
								CONTINUE TO HOME
							</Button>
						)}
					</div>
				</LayoutSection>
			</PageLayout>
		</motion.div>
	);
}

export default CheckInComplete;