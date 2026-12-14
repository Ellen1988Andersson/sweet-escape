import { motion, useReducedMotion } from "motion/react";

import Card from "../Card";
import Button from "../Button";
import AppIcon from "../AppIcon";
import { GOAL_OPTIONS } from "../../constants/goalOptions";

interface GoalSetupStepProps {
	profileName: string;
	onProfileNameChange: (name: string) => void;
	onNameBlur: () => void;
	isNameInvalid: boolean;
	goalDays: number | null;
	onGoalDaysChange: (days: number) => void;
	canContinue: boolean;
	onContinue: () => void;
}

function GoalSetupStep({
	profileName,
	onProfileNameChange,
	onNameBlur,
	isNameInvalid,
	goalDays,
	onGoalDaysChange,
	canContinue,
	onContinue,
}: GoalSetupStepProps) {
	const shouldReduceMotion = useReducedMotion();

	return (
		<div className="space-y-6">
			<Card variant="emeraldInk" className="space-y-2 p-4">
				<label
					htmlFor="profile-name"
					className="block text-sm font-bold text-(--color-badge)"
				>
					Your name{" "}
					<span className="text-(--color-icon)" aria-hidden="true">
						*
					</span>
				</label>

				<input
					id="profile-name"
					type="text"
					required
					aria-required="true"
					aria-invalid={isNameInvalid}
					aria-describedby={
						isNameInvalid ? "profile-name-error" : undefined
					}
					value={profileName}
					onChange={(e) => onProfileNameChange(e.target.value)}
					onBlur={onNameBlur}
					placeholder="What's your name?"
					maxLength={40}
					className={`w-full rounded-xl border-2 bg-(--color-badge) px-3.5 py-2.5 text-sm font-semibold text-(--color-badge-text) shadow-[inset_0_2px_0_var(--color-shadow)] placeholder:font-normal placeholder:text-(--color-badge-text)/70 focus:outline-none ${
						isNameInvalid
							? "border-(--color-icon) focus:border-(--color-icon)"
							: "border-(--color-primary-dark) focus:border-(--color-accent)"
					}`}
				/>

				{isNameInvalid && (
					<p
						id="profile-name-error"
						role="alert"
						className="text-xs font-semibold text-(--color-badge)"
					>
						Please enter your name before starting your Sweet Escape!
					</p>
				)}
			</Card>

			<motion.div
				initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.3 }}
				className="grid grid-cols-2 gap-3 sm:grid-cols-3"
				role="group"
				aria-label="Choose your sugar-free goal"
			>
				{GOAL_OPTIONS.map((days) => {
					const selected = goalDays === days;

					return (
						<button
							key={days}
							type="button"
							onClick={() => onGoalDaysChange(days)}
							aria-pressed={selected}
							className={`group flex min-h-15 cursor-pointer items-center justify-between gap-2 rounded-2xl border-2 border-b-4 border-(--color-primary-dark) px-4 py-3 text-left transition-all active:translate-y-0.5 active:border-b-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-accent) ${
								selected
									? "bg-(--color-accent-hover) text-(--color-badge-text) shadow-(--color-shadow)"
									: "bg-(--color-badge) text-(--color-badge-text) shadow-(--color-shadow)"
							}`}
						>
							<span className="flex items-baseline gap-1.5">
								<span className="text-2xl font-bold">{days}</span>
								<span className="text-sm font-medium opacity-80">
									days
								</span>
							</span>

							{selected && (
								<AppIcon
									icon="solar:check-circle-bold"
									size={20}
									className="shrink-0 text-(--color-badge-text)! drop-shadow-none!"
								/>
							)}
						</button>
					);
				})}
			</motion.div>

			<div className="flex justify-end pt-1">
				<Button
					type="button"
					variant="primary"
					disabled={!canContinue}
					onClick={onContinue}
				>
					CONTINUE
				</Button>
			</div>
		</div>
	);
}

export default GoalSetupStep;