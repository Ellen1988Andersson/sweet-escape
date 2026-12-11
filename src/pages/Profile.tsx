import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";

import PageLayout, { LayoutSection } from "../components/PageLayout";
import SpeechBubble from "../components/SpeechBubble";
import Button from "../components/Button";
import { useProgress } from "../hooks/useProgress";
import { calculateJourneyProgress } from "../utils/progress";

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
		breakActiveGoal,
		resetProgress,
	} = useProgress();

	const [nameInput, setNameInput] = useState<string>(
		progress.profileName ?? "",
	);
	const [nameError, setNameError] = useState<string | null>(null);
	const [showEndGoalModal, setShowEndGoalModal] = useState(false);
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
		setShowEndGoalModal(false);
	}

	function handleConfirmResetAll() {
		if (resetProgress()) {
			showToast("All progress reset");
		}
		setShowResetModal(false);
		setNameError(null);
	}

	return (
		<PageLayout
			title={<span className="text-[#243B8F]">My Profile</span>}
			subtitle="Your personal sugar-free journey."
		>
			{/* 1. Profile & Total XP */}
			<LayoutSection
				label="Profile & Total XP"
				badgeVariant="creamSoda"
				variant="blueberry"
			>
				<div className="flex items-center justify-between gap-4 rounded-2xl border-2 border-b-4 border-[#15245C] bg-[#FFF0C9] p-4 text-[#243B8F] shadow-[inset_0_2px_0_rgba(255,255,255,0.85)]">
					<div>
						<p className="text-xs font-black uppercase tracking-wider text-[#243B8F]/75">
							Level {xpRank.level} · {xpRank.title}
						</p>
						<p className="mt-1 text-3xl font-black leading-none">
							{progress.totalXp} XP
						</p>
						<p className="mt-1.5 text-xs font-semibold text-[#243B8F]/80">
							+10 XP earned for every daily check-in
						</p>
					</div>

					<Icon
						icon="solar:stars-bold"
						width={40}
						height={40}
						className="shrink-0 text-[#243B8F]"
						aria-hidden="true"
					/>
				</div>

				<form onSubmit={handleSaveName} className="mt-5 space-y-2.5">
					<label
						htmlFor="profile-display-name"
						className="block text-sm font-bold text-white"
					>
						Display name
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
							className="flex-1 rounded-xl border-2 border-[#15245C] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#243B8F] shadow-[inset_0_2px_0_rgba(36,59,143,0.08)] placeholder:font-normal placeholder:text-[#243B8F]/50 focus:border-[#FFF0C9] focus:outline-none"
						/>

						<Button
							type="submit"
							variant="primary"
							size="sm"
							disabled={!hasNameChanged || trimmedInput.length === 0}
						>
							SAVE NAME
						</Button>
					</div>

					{nameError && (
						<p
							id="profile-name-err"
							role="alert"
							className="text-xs font-bold text-[#FFF0C9]"
						>
							{nameError}
						</p>
					)}
				</form>
			</LayoutSection>

			{/* 2. Statistics */}
			<LayoutSection
				label="Statistics"
				badgeVariant="creamSoda"
				variant="blueberry"
			>
				<h2 className="text-lg font-black text-white">Journey overview</h2>
				<p className="mt-1 text-sm text-white/80">
					Your milestones and check-in history at a glance.
				</p>

				<div className="mt-4 grid grid-cols-2 gap-3">
					<div className="flex flex-col items-center rounded-2xl border-2 border-b-4 border-[#15245C] bg-[#FFF0C9] px-3 py-4 text-center text-[#243B8F] shadow-[inset_0_2px_0_rgba(255,255,255,0.85)]">
						<Icon
							icon="solar:cup-star-bold"
							width={30}
							height={30}
							className="text-[#243B8F]"
							aria-hidden="true"
						/>
						<p className="mt-2 text-2xl font-black">
							{effectiveBestStreak}
						</p>
						<p className="mt-0.5 text-xs font-bold text-[#243B8F]/80">
							Best streak (days)
						</p>
					</div>

					<div className="flex flex-col items-center rounded-2xl border-2 border-b-4 border-[#15245C] bg-[#FFF0C9] px-3 py-4 text-center text-[#243B8F] shadow-[inset_0_2px_0_rgba(255,255,255,0.85)]">
						<Icon
							icon="solar:fire-bold"
							width={30}
							height={30}
							className="text-[#243B8F]"
							aria-hidden="true"
						/>
						<p className="mt-2 text-2xl font-black">{currentStreakDays}</p>
						<p className="mt-0.5 text-xs font-bold text-[#243B8F]/80">
							Current streak
						</p>
					</div>

					<div className="flex flex-col items-center rounded-2xl border-2 border-b-4 border-[#15245C] bg-[#FFF0C9] px-3 py-4 text-center text-[#243B8F] shadow-[inset_0_2px_0_rgba(255,255,255,0.85)]">
						<Icon
							icon="solar:check-circle-bold"
							width={30}
							height={30}
							className="text-[#243B8F]"
							aria-hidden="true"
						/>
						<p className="mt-2 text-2xl font-black">
							{totalCheckInsCount}
						</p>
						<p className="mt-0.5 text-xs font-bold text-[#243B8F]/80">
							Total check-ins
						</p>
					</div>

					<div className="flex flex-col items-center rounded-2xl border-2 border-b-4 border-[#15245C] bg-[#FFF0C9] px-3 py-4 text-center text-[#243B8F] shadow-[inset_0_2px_0_rgba(255,255,255,0.85)]">
						<Icon
							icon="solar:medal-ribbons-star-bold"
							width={30}
							height={30}
							className="text-[#243B8F]"
							aria-hidden="true"
						/>
						<p className="mt-2 text-2xl font-black">
							{completedGoalsCount}
						</p>
						<p className="mt-0.5 text-xs font-bold text-[#243B8F]/80">
							Completed goals
						</p>
					</div>
				</div>
			</LayoutSection>

			{/* 3. Current goal */}
			<LayoutSection
				label="Current goal"
				badgeVariant="creamSoda"
				variant="blueberry"
			>
				{activeGoal && activeJourney ? (
					<div className="space-y-4">
						<div className="rounded-2xl border-2 border-b-4 border-[#15245C] bg-[#FFF0C9] p-4 text-[#243B8F] shadow-[inset_0_2px_0_rgba(255,255,255,0.85)]">
							<div className="flex items-start justify-between gap-3">
								<div>
									<p className="text-xs font-black uppercase tracking-wider text-[#243B8F]/75">
										Active challenge
									</p>
									<h2 className="mt-1 text-xl font-black">
										{activeGoal.targetDays}-day sugar-free goal
									</h2>
									<p className="mt-1 text-xs font-semibold text-[#243B8F]/80">
										Started {formatDisplayDate(activeGoal.startDate)} ·{" "}
										{activeJourney.completedDays} / {activeJourney.goalDays}{" "}
										days completed
									</p>
								</div>

								<Icon
									icon="solar:calendar-bold"
									width={30}
									height={30}
									className="shrink-0 text-[#243B8F]"
									aria-hidden="true"
								/>
							</div>
						</div>

						<div className="flex flex-wrap items-center justify-between gap-3 pt-1">
							<p className="text-xs text-white/80">
								Need a fresh start? Ending your goal saves your streak in
								history.
							</p>
							<Button
								type="button"
								variant="danger"
								size="sm"
								onClick={() => setShowEndGoalModal(true)}
							>
								END CURRENT GOAL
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
							<SpeechBubble variant="creamSoda" tail="left">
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
						className="cursor-pointer text-xs font-extrabold text-[#FFF0C9] underline underline-offset-4 hover:text-white"
					>
						Reset all progress
					</button>
				</div>
			</LayoutSection>

			{/* End current goal confirmation dialog */}
			{showEndGoalModal && (
				<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
					<div
						role="dialog"
						aria-modal="true"
						aria-labelledby="end-goal-modal-title"
						className="w-full max-w-sm rounded-3xl border-2 border-[#15245C] bg-[#FFF0C9] p-6 text-center text-[#243B8F] shadow-2xl"
					>
						<img
							src="/images/sad.png"
							alt="Sugar with a caring expression"
							className="mx-auto h-20 w-20 object-contain"
						/>
						<h3
							id="end-goal-modal-title"
							className="mt-3 text-xl font-black text-[#243B8F]"
						>
							End your current goal?
						</h3>
						<p className="mt-2 text-sm text-[#243B8F]/85">
							Your current streak will end and move to your Streak history,
							but your XP and check-ins stay saved.
						</p>
						<div className="mt-6 flex justify-end gap-2.5">
							<Button
								type="button"
								variant="secondary"
								size="sm"
								onClick={() => setShowEndGoalModal(false)}
							>
								KEEP GOING
							</Button>
							<Button
								type="button"
								variant="danger"
								size="sm"
								onClick={handleConfirmEndGoal}
							>
								END GOAL
							</Button>
						</div>
					</div>
				</div>
			)}

			{/* Reset all progress confirmation dialog */}
			{showResetModal && (
				<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
					<div
						role="dialog"
						aria-modal="true"
						aria-labelledby="reset-all-modal-title"
						className="w-full max-w-sm rounded-3xl border-2 border-[#15245C] bg-[#FFF0C9] p-6 text-center text-[#243B8F] shadow-2xl"
					>
						<img
							src="/images/grumpy.png"
							alt="Sugar looking serious"
							className="mx-auto h-20 w-20 object-contain"
						/>
						<h3
							id="reset-all-modal-title"
							className="mt-3 text-xl font-black text-[#243B8F]"
						>
							Reset all progress?
						</h3>
						<p className="mt-2 text-sm text-[#243B8F]/85">
							This permanently removes your active goal, streak records,
							check-ins, XP, and saved name from this browser.
						</p>
						<div className="mt-6 flex justify-end gap-2.5">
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
								variant="danger"
								size="sm"
								onClick={handleConfirmResetAll}
							>
								RESET ALL
							</Button>
						</div>
					</div>
				</div>
			)}
		</PageLayout>
	);
}

export default Profile;