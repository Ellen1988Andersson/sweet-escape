import Card from "../Card";
import Button from "../Button";
import AppIcon from "../AppIcon";
import { GOAL_OPTIONS } from "../../constants/profileOptions";

interface ChangeGoalModalProps {
	confirmingEndGoal: boolean;
	selectedTargetDays: number;
	currentTargetDays: number;
	completedDays: number;
	onSelectTargetDays: (days: number) => void;
	onClose: () => void;
	onSaveGoalLength: () => void;
	onStartConfirmEndGoal: () => void;
	onCancelConfirmEndGoal: () => void;
	onConfirmEndGoal: () => void;
}

function ChangeGoalModal({
	confirmingEndGoal,
	selectedTargetDays,
	currentTargetDays,
	completedDays,
	onSelectTargetDays,
	onClose,
	onSaveGoalLength,
	onStartConfirmEndGoal,
	onCancelConfirmEndGoal,
	onConfirmEndGoal,
}: ChangeGoalModalProps) {
	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
			<Card
				variant="emeraldInk"
				className="w-full max-w-sm text-white shadow-[inset_0_2px_0_rgba(255,255,255,0.2),0_16px_32px_rgba(3,46,35,0.45)]"
			>
				{!confirmingEndGoal ? (
					<>
						<div className="text-center">
							<img
								src="/images/determined.png"
								alt="Sugar helping adjust your goal"
								className="mx-auto h-20 w-20 object-contain"
							/>
							<h3
								id="change-goal-modal-title"
								className="mt-2 text-xl font-black text-white"
							>
								Update your goal
							</h3>
							<p className="mt-1 text-xs font-medium text-white/80">
								You&apos;ve completed {completedDays}{" "}
								{completedDays === 1 ? "day" : "days"} so far. Extend or
								shorten your challenge below.
							</p>
						</div>

						<div
							role="group"
							aria-label="Select new goal length"
							className="mt-4 grid grid-cols-3 grid-rows-2 gap-2.5"
						>
							{GOAL_OPTIONS.map((days) => {
								const isSelected = selectedTargetDays === days;

								return (
									<button
										key={days}
										type="button"
										onClick={() => onSelectTargetDays(days)}
										aria-pressed={isSelected}
										className={`flex h-14 w-full min-w-0 cursor-pointer items-center justify-between gap-1 rounded-2xl border-2 border-b-4 border-(--color-primary-dark) px-3 py-2 text-left transition-all active:translate-y-0.5 active:border-b-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-badge) ${
											isSelected
												? "bg-(--color-badge) text-(--color-badge-text) shadow-[inset_0_2px_0_rgba(255,255,255,0.45)]"
												: "bg-white text-(--color-primary) shadow-[inset_0_2px_0_rgba(255,255,255,0.9)] hover:bg-(--color-primary) hover:text-white"
										}`}
									>
										<span className="text-lg font-black leading-none">
											{days}d
										</span>

										{isSelected && (
											<AppIcon
												icon="solar:check-circle-bold"
												size={18}
												className="shrink-0 text-(--color-badge-text)! drop-shadow-none!"
											/>
										)}
									</button>
								);
							})}
						</div>

						<div className="mt-5 flex items-center justify-end gap-2.5">
							<Button
								type="button"
								variant="secondary"
								size="sm"
								onClick={onClose}
							>
								CANCEL
							</Button>
							<Button
								type="button"
								variant="primary"
								size="sm"
								disabled={selectedTargetDays === currentTargetDays}
								onClick={onSaveGoalLength}
							>
								SAVE GOAL
							</Button>
						</div>

						<div className="mt-5 border-t-2 border-white/15 pt-3.5 text-center">
							<button
								type="button"
								onClick={onStartConfirmEndGoal}
								className="cursor-pointer text-xs font-extrabold text-(--color-badge) underline underline-offset-4 hover:text-white"
							>
								Or end current goal
							</button>
						</div>
					</>
				) : (
					<div className="text-center">
						<img
							src="/images/sad.png"
							alt="Sugar with a caring expression"
							className="mx-auto h-20 w-20 object-contain"
						/>
						<h3
							id="change-goal-modal-title"
							className="mt-3 text-xl font-black text-white"
						>
							End your current goal?
						</h3>
						<p className="mt-2 text-sm text-white/80">
							Your current streak will end and move to your Streak
							history, but your XP and check-ins stay saved.
						</p>
						<div className="mt-6 flex items-center justify-end gap-2.5">
							<Button
								type="button"
								variant="secondary"
								size="sm"
								onClick={onCancelConfirmEndGoal}
							>
								BACK
							</Button>
							<Button
								type="button"
								variant="primary"
								size="sm"
								onClick={onConfirmEndGoal}
							>
								END GOAL
							</Button>
						</div>
					</div>
				)}
			</Card>
		</div>
	);
}

export default ChangeGoalModal;