import { motion, useReducedMotion } from "motion/react";

import Card from "../Card";
import Button from "../Button";
import AppIcon from "../AppIcon";

interface StartIntroProps {
	onContinue: () => void;
}

function StartIntro({ onContinue }: StartIntroProps) {
	const shouldReduceMotion = useReducedMotion();

	return (
		<div className="space-y-6">
			<motion.div
				initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.3 }}
				className="space-y-3"
			>
				<Card
					variant="emeraldInk"
					className="flex items-center gap-4 px-5 py-4"
				>
					<AppIcon icon="solar:fire-bold" size={26} />

					<div>
						<h2 className="text-sm font-bold text-(--color-badge)">
							Track your streak
						</h2>
						<p className="mt-0.5 text-sm leading-5 text-(--color-badge)/80">
							Every completed day past midnight counts toward your streak.
						</p>
					</div>
				</Card>

				<Card
					variant="emeraldInk"
					className="flex items-center gap-4 px-5 py-4"
				>
					<AppIcon icon="solar:check-circle-bold" size={26} />

					<div>
						<h2 className="text-sm font-bold text-(--color-badge)">
							Check in daily
						</h2>
						<p className="mt-0.5 text-sm leading-5 text-(--color-badge)/80">
							Reflect on your mood, progress, and cravings.
						</p>
					</div>
				</Card>

				<Card
					variant="emeraldInk"
					className="flex items-center gap-4 px-5 py-4"
				>
					<AppIcon icon="solar:stars-bold" size={26} />

					<div>
						<h2 className="text-sm font-bold text-(--color-badge)">
							Earn XP as you go
						</h2>
						<p className="mt-0.5 text-sm leading-5 text-(--color-badge)/80">
							Get rewarded for completing your daily check-ins.
						</p>
					</div>
				</Card>
			</motion.div>

			<div className="flex justify-end pt-1">
				<Button
					type="button"
					variant="primary"
					onClick={onContinue}
				>
					CONTINUE
				</Button>
			</div>
		</div>
	);
}

export default StartIntro;