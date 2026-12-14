import { useEffect, useState } from "react";

import PageLayout, { LayoutSection } from "../components/PageLayout";
import SpeechBubble from "../components/SpeechBubble";
import Button from "../components/Button";
import AppIcon from "../components/AppIcon";
import StatTile from "../components/StatTile";
import Card from "../components/Card";
import { useProgress } from "../hooks/useProgress";
import { calculateJourneyProgress } from "../utils/progress";

const GOAL_OPTIONS = [7, 30, 60, 90, 180, 365];

function formatDisplayDate(isoDate: string): string {
	const parsed = new Date(isoDate);
	if (Number.isNaN(parsed.getTime())) return isoDate;

	return parsed.toLocaleDateString("en-US", {
		month: "short",
		day: "numeric",
		year: "numeric",
	});
}

function getXpLevel(totalXp: number): { level: number; title: string } {
	if (totalXp >= 500) return { level: 5, title: "Sugar-Free Legend" };
	if (totalXp >= 250) return { level: 4, title: "Habit Master" };
	if (totalXp >= 100) return { level: 3, title: "Steady Escaper" };
	if (totalXp >= 30) return { level: 2, title: "Momentum Builder" };
	return { level: 1, title: "Fresh Starter" };
}

function Profile() {
	const {
		progress,
		currentStreakDays,
		effectiveBestStreak,
		showToast,
		updateProfileName,
		updateGoalDuration,
		breakActiveGoal,
		resetProgress,
	} = useProgress();

	const [nameInput, setNameInput] = useState<string>(
		progress.profileName ?? "",
	);
	const [nameError, setNameError] = useState<string | null>(null);
	const [showChangeGoalModal, setShowChangeGoalModal] = useState(false);
	const [selectedTargetDays, setSelectedTargetDays] = useState<number>(30);
	const [confirmingEndGoal, setConfirmingEndGoal] = useState(false);
	const [showResetModal, setShowResetModal] = useState(false);

	useEffect(() => {
		setNameInput(progress.profileName ?? "");
	}, [progress.profileName]);

	const activeGoal = progress.activeGoal;
	const trimmedInput = nameInput.trim();
	const currentSavedName = (progress.profileName ?? "").trim();
	const hasNameChanged = trimmedInput !== currentSavedName;

	const completedGoalsCount = progress.pastGoals.filter(
		(goal) => goal.status === "completed",
	).length;
	const totalCheckInsCount = progress.checkIns.length;

	const xpRank = getXpLevel(progress.totalXp);

	const activeJourney = activeGoal
		? calculateJourneyProgress(activeGoal.startDate, activeGoal.targetDays)
		: null;

	function handleOpenChangeGoalModal() {
		if (!activeGoal) return;
		setSelectedTargetDays(activeGoal.targetDays);
		setConfirmingEndGoal(false);
		setShowChangeGoalModal(true);
	}

	function handleSaveGoalLength() {
		if (!activeGoal || !activeJourney) return;
		if (selectedTargetDays === activeGoal.targetDays) {
			setShowChangeGoalModal(false);
			return;
		}

		const willCompleteImmediately =
			selectedTargetDays <= activeJourney.completedDays;

		if (updateGoalDuration(selectedTargetDays)) {
			showToast(
				willCompleteImmediately
					? `${selectedTargetDays}-day goal completed!`
					: `Goal updated to ${selectedTargetDays} days!`,
			);
		}
		setShowChangeGoalModal(false);
		setConfirmingEndGoal(false);
	}

	function handleSaveName(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();

		if (trimmedInput.length === 0) {
			setNameError("Please enter a name.");
			return;
		}

		setNameError(null);
		if (updateProfileName(trimmedInput)) {
			showToast("Name updated!");
		}
	}

	function handleConfirmEndGoal() {
		if (breakActiveGoal()) {
			showToast("Goal ended · streak saved");
		}
		setShowChangeGoalModal(false);
		setConfirmingEndGoal(false);
	}

	function handleConfirmResetAll() {
		if (resetProgress()) {
			showToast("All progress reset");
		}
		setShowResetModal(false);
		setNameError(null);
	}

	return (
		<PageLayout title={<span className="text-(--color-heading)">My Profile</span>}>
			<LayoutSection
				label="Profile & Total XP"
				badgeVariant="champagne"
				variant="emeraldInk"
			>
				<div className="flex items-center justify-between gap-4 rounded-2xl border-2 border-b-4 border-(--color-primary-dark) bg-(--color-badge) p-4 text-(--color-badge-text) shadow-[inset_0_2px_0_rgba(255,255,255,0.45)]">
					<div>
						<p className="text-xs font-black uppercase tracking-wider text-(--color-badge-text)/75">
							Level {xpRank.level} · {xpRank.title}
						</p>
						<p className="mt-1 text-3xl font-black leading-none">
							{progress.totalXp} XP
						</p>
					</div>

					<AppIcon icon="solar:stars-bold" size={40} strongShadow />
				</div>

				<form onSubmit={handleSaveName} className="mt-5 space-y-2.5">
					<label
						htmlFor="profile-display-name"
						className="block text-sm font-bold text-white"
					>
						Name
					</label>

					<div className="flex flex-col gap-2.5 sm:flex-row">
						<input
							id="profile-display-name"
							type="text"
							value={nameInput}
							onChange={(e) => {
								setNameInput(e.target.value);
								if (nameError) setNameError(null);
							}}
							placeholder="Your name"
							maxLength={40}
							aria-invalid={Boolean(nameError)}
							aria-describedby={nameError ? "profile-name-err" : undefined}
							className="flex-1 rounded-xl border-2 border-(--color-primary-dark) bg-(--color-badge) px-3.5 py-2.5 text-sm font-semibold text-(--color-badge-text) shadow-[inset_0_2px_0_rgba(6,78,59,0.08)] placeholder:font-normal placeholder:text-(--color-badge-text)/60 focus:border-(--color-primary) focus:outline-none"
						/>

						<Button
							type="submit"
							variant="primary"
							disabled={!hasNameChanged || trimmedInput.length === 0}
						>
							SAVE NAME
						</Button>
					</div>

					{nameError && (
						<p
							id="profile-name-err"
							role="alert"
							className="text-xs font-bold text-(--color-badge)"
						>
							{nameError}
						</p>
					)}
				</form>
			</LayoutSection>

			<LayoutSection
				label="Statistics"
				badgeVariant="champagne"
				variant="emeraldInk"
			>
				<div className="mt-4 grid grid-cols-2 gap-3">
					<StatTile
						icon="solar:cup-star-bold"
						value={effectiveBestStreak}
						label="Best streak (days)"
						variant="cream"
					/>
					<StatTile
						icon="solar:fire-bold"
						value={currentStreakDays}
						label="Current streak"
						variant="cream"
					/>
					<StatTile
						icon="solar:check-circle-bold"
						value={totalCheckInsCount}
						label="Total check-ins"
						variant="cream"
					/>
					<StatTile
						icon="solar:medal-ribbons-star-bold"
						value={completedGoalsCount}
						label="Completed goals"
						variant="cream"
					/>
				</div>
			</LayoutSection>

			<LayoutSection
				label="Current goal"
				badgeVariant="champagne"
				variant="emeraldInk"
			>
				{activeGoal && activeJourney ? (
					<div className="space-y-4">
						<div className="rounded-2xl border-2 border-b-4 border-(--color-primary-dark) bg-(--color-badge) p-4 text-(--color-badge-text) shadow-[inset_0_2px_0_rgba(255,255,255,0.45)]">
							<div className="flex items-start justify-between gap-3">
								<div>
									<h2 className="mt-1 text-xl font-black">
										{activeGoal.targetDays}-day sugar-free goal
									</h2>
									<p className="mt-1 text-xs font-semibold text-(--color-badge-text)/80">
										Started {formatDisplayDate(activeGoal.startDate)} ·{" "}
										{activeJourney.completedDays} / {activeJourney.goalDays}{" "}
										days completed
									</p>
								</div>

								<AppIcon icon="solar:calendar-bold" size={30} />
							</div>
						</div>

						<div className="flex flex-wrap items-center justify-between gap-3 pt-1">
							<p className="text-xs text-white/80">
								Adjust your target days or end your current goal.
							</p>
							<Button
								type="button"
								variant="secondary"
								onClick={handleOpenChangeGoalModal}
							>
								CHANGE GOAL
							</Button>
						</div>
					</div>
				) : (
					<div className="space-y-5">
						<div className="flex items-center gap-3">
							<img
								src="/images/happy_waving.png"
								alt="Sugar waving hello"
								className="h-24 w-24 shrink-0 object-contain"
							/>
							<SpeechBubble variant="champagne" tail="left">
								<p className="font-extrabold">No active goal right now</p>
								<p className="mt-1">
									Whenever you&apos;re ready, pick a new target length and
									continue building your streak.
								</p>
							</SpeechBubble>
						</div>

						<div className="flex justify-end">
							<Button to="/start" variant="primary">
								START NEW GOAL
							</Button>
						</div>
					</div>
				)}

				<div className="mt-6 flex items-center justify-between gap-3 border-t-2 border-white/15 pt-4">
					<p className="text-xs text-white/75">
						Want to clear all saved data on this device?
					</p>
					<button
						type="button"
						onClick={() => setShowResetModal(true)}
						className="cursor-pointer text-xs font-extrabold text-(--color-badge) underline underline-offset-4 hover:text-white"
					>
						Reset all progress
					</button>
				</div>
			</LayoutSection>

			{showChangeGoalModal && activeGoal && activeJourney && (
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
										You&apos;ve completed {activeJourney.completedDays}{" "}
										{activeJourney.completedDays === 1 ? "day" : "days"} so far.
										Extend or shorten your challenge below.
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
												onClick={() => setSelectedTargetDays(days)}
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
										onClick={() => setShowChangeGoalModal(false)}
									>
										CANCEL
									</Button>
									<Button
										type="button"
										variant="primary"
										size="sm"
										disabled={selectedTargetDays === activeGoal.targetDays}
										onClick={handleSaveGoalLength}
									>
										SAVE GOAL
									</Button>
								</div>

								<div className="mt-5 border-t-2 border-white/15 pt-3.5 text-center">
									<button
										type="button"
										onClick={() => setConfirmingEndGoal(true)}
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
										onClick={() => setConfirmingEndGoal(false)}
									>
										BACK
									</Button>
									<Button
										type="button"
										variant="primary"
										size="sm"
										onClick={handleConfirmEndGoal}
									>
										END GOAL
									</Button>
								</div>
							</div>
						)}
					</Card>
				</div>
			)}

			{showResetModal && (
				<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
					<Card
						variant="emeraldInk"
						className="w-full max-w-sm text-center text-white shadow-[inset_0_2px_0_rgba(255,255,255,0.2),0_16px_32px_rgba(3,46,35,0.45)]"
					>
						<img
							src="/images/grumpy.png"
							alt="Sugar looking serious"
							className="mx-auto h-20 w-20 object-contain"
						/>
						<h3
							id="reset-all-modal-title"
							className="mt-3 text-xl font-black text-white"
						>
							Reset all progress?
						</h3>
						<p className="mt-2 text-sm text-white/80">
							This permanently removes your active goal, streak records,
							check-ins, XP, and saved name from this browser.
						</p>
						<div className="mt-6 flex items-center justify-end gap-2.5">
							<Button
								type="button"
								variant="secondary"
								size="sm"
								onClick={() => setShowResetModal(false)}
							>
								CANCEL
							</Button>
							<Button
								type="button"
								variant="primary"
								size="sm"
								onClick={handleConfirmResetAll}
							>
								RESET ALL
							</Button>
						</div>
					</Card>
				</div>
			)}
		</PageLayout>
	);
}

export default Profile;