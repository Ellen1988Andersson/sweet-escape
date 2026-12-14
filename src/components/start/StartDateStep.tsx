import { motion, useReducedMotion } from "motion/react";

import Card from "../Card";
import Button from "../Button";
import SpeechBubble from "../SpeechBubble";
import AppIcon from "../AppIcon";

interface StartDateStepProps {
	hadSugarToday: boolean;
	onHadSugarTodayChange: (value: boolean) => void;
	errorMessage: string | null;
	canStart: boolean;
	onStart: () => void;
}

function StartDateStep({
	hadSugarToday,
	onHadSugarTodayChange,
	errorMessage,
	canStart,
	onStart,
}: StartDateStepProps) {
	const shouldReduceMotion = useReducedMotion();

	return (
		<div className="space-y-6">
			<motion.div
				initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.3 }}
				className="space-y-5"
			>
				<Card variant="emeraldInk" className="space-y-3 p-4">
					<span className="block text-sm font-bold text-white">
						Have you had any sugar or snacks today?
					</span>

					<div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
						<button
							type="button"
							onClick={() => onHadSugarTodayChange(false)}
							aria-pressed={!hadSugarToday}
							className={`flex cursor-pointer items-center justify-between gap-2 rounded-2xl border-2 border-b-4 px-4 py-3.5 text-left transition-all active:translate-y-0.5 active:border-b-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-accent) ${
								!hadSugarToday
									? "border-(--color-primary-dark) bg-[#34C712] text-white shadow-[inset_0_2px_0_rgba(255,255,255,0.5)]"
									: "border-(--color-primary-dark) bg-(--color-badge) text-(--color-badge-text) shadow-[inset_0_2px_0_rgba(255,255,255,0.15)]"
							}`}
						>
							<span className="text-sm font-bold">No, start today</span>

							{!hadSugarToday && (
								<AppIcon
									icon="solar:check-circle-bold"
									size={20}
									className="shrink-0 text-white! drop-shadow-none!"
								/>
							)}
						</button>

						<button
							type="button"
							onClick={() => onHadSugarTodayChange(true)}
							aria-pressed={hadSugarToday}
							className={`flex cursor-pointer items-center justify-between gap-2 rounded-2xl border-2 border-b-4 px-4 py-3.5 text-left transition-all active:translate-y-0.5 active:border-b-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-accent) ${
								hadSugarToday
									? "border-(--color-primary-dark) bg-[#34C712] text-white shadow-[inset_0_2px_0_rgba(255,255,255,0.5)]"
									: "border-(--color-primary-dark) bg-(--color-badge) text-(--color-badge-text) shadow-[inset_0_2px_0_rgba(255,255,255,0.15)]"
							}`}
						>
							<span className="text-sm font-bold">
								Yes, start tomorrow
							</span>

							{hadSugarToday && (
								<AppIcon
									icon="solar:check-circle-bold"
									size={20}
									className="shrink-0 text-white! drop-shadow-none!"
								/>
							)}
						</button>
					</div>
				</Card>

				<div className="flex items-center gap-3">
					<img
						src={
							hadSugarToday
								? "/images/peekaboo.png"
								: "/images/confident.png"
						}
						alt={
							hadSugarToday
								? "Sugar peeking in before your goal starts tomorrow"
								: "Sugar looking confident about starting your streak today"
						}
						className="h-24 w-24 shrink-0 object-contain"
					/>

					<SpeechBubble
						variant="champagne"
						tail="left"
						className="max-w-md flex-1"
					>
						<p className="font-extrabold">
							{hadSugarToday
								? "Your goal starts at 00:00 tomorrow! Fresh start ahead."
								: "Your streak counts from 00:00 today! Let's do this."}
						</p>
					</SpeechBubble>
				</div>
			</motion.div>

			{errorMessage && (
				<p
					role="alert"
					className="rounded-xl border-2 border-[#6E0925] bg-[#E8255A] px-4 py-3 text-sm font-bold text-white"
				>
					{errorMessage}
				</p>
			)}

			<div className="flex justify-end pt-1">
				<Button
					type="button"
					variant="primary"
					disabled={!canStart}
					onClick={onStart}
				>
					START GOAL
				</Button>
			</div>
		</div>
	);
}

export default StartDateStep;