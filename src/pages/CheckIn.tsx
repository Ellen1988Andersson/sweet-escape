import { useState } from "react";
import { useSearchParams } from "react-router-dom";

import PageLayout, { LayoutSection } from "../components/PageLayout";
import Button from "../components/Button";
import SpeechBubble from "../components/SpeechBubble";
import AppIcon from "../components/AppIcon";
import StepProgressBar from "../components/StepProgressBar";
import ChoiceCard from "../components/check-in/ChoiceCard";
import CheckInComplete from "../components/check-in/CheckInComplete";
import BreakStreakConfirmation from "../components/check-in/BreakStreakConfirmation";
import { useProgress } from "../hooks/useProgress";
import {
	MOOD_OPTIONS,
	TRACK_OPTIONS,
	CRAVING_OPTIONS,
} from "../constants/checkInOptions";
import type { TrackStatusChoice } from "../constants/checkInOptions";
import type { CravingLevel, MoodLevel } from "../types/tracker";

function BackArrowIcon() {
	return (
		<AppIcon
			icon="solar:alt-arrow-left-bold"
			size={24}
			className="text-(--color-badge-text)! drop-shadow-none!"
		/>
	);
}

function CheckIn() {
	const [searchParams] = useSearchParams();
	const editParam = searchParams.get("edit") === "true";

	const {
		progress,
		hasCheckedInToday,
		todaysCheckIn,
		currentStreakDays,
		effectiveBestStreak,
		showToast,
		submitCheckIn,
	} = useProgress();

	const canAutoEditOnLoad = editParam && todaysCheckIn !== null;

	const [step, setStep] = useState<1 | 2 | 3>(1);
	const [mood, setMood] = useState<MoodLevel | null>(
		canAutoEditOnLoad ? todaysCheckIn.mood : null,
	);
	const [trackChoice, setTrackChoice] = useState<TrackStatusChoice | null>(
		canAutoEditOnLoad
			? todaysCheckIn.stayedSugarFree
				? "on-track"
				: "a-little"
			: null,
	);
	const [craving, setCraving] = useState<CravingLevel | null>(
		canAutoEditOnLoad ? todaysCheckIn.craving : null,
	);

	const [isEditingToday, setIsEditingToday] = useState(canAutoEditOnLoad);
	const [completed, setCompleted] = useState(false);
	const [showBreakConfirmation, setShowBreakConfirmation] = useState(false);
	const [brokenStreakDays, setBrokenStreakDays] = useState(0);
	const [didBreakGoal, setDidBreakGoal] = useState(false);
	const [earnedXpThisSubmit, setEarnedXpThisSubmit] = useState(0);
	const [wasUpdatedSubmit, setWasUpdatedSubmit] = useState(false);
	const [prevEditParam, setPrevEditParam] = useState(editParam);

	if (editParam !== prevEditParam) {
		setPrevEditParam(editParam);
		if (editParam && todaysCheckIn && !completed && !isEditingToday) {
			setMood(todaysCheckIn.mood);
			setTrackChoice(todaysCheckIn.stayedSugarFree ? "on-track" : "a-little");
			setCraving(todaysCheckIn.craving);
			setStep(1);
			setIsEditingToday(true);
		}
	}

	const selectedTrackOption =
		TRACK_OPTIONS.find((opt) => opt.value === trackChoice) ?? null;
	const isBreakingGoal =
		selectedTrackOption !== null &&
		!selectedTrackOption.stayedSugarFree &&
		progress.activeGoal !== null;

	const canContinue =
		(step === 1 && mood !== null) ||
		(step === 2 && trackChoice !== null) ||
		(step === 3 && craving !== null);

	function handleStartUpdateCheckIn() {
		if (!todaysCheckIn) return;

		setMood(todaysCheckIn.mood);
		setTrackChoice(todaysCheckIn.stayedSugarFree ? "on-track" : "a-little");
		setCraving(todaysCheckIn.craving);
		setStep(1);
		setCompleted(false);
		setIsEditingToday(true);
	}

	function finalizeCheckIn() {
		if (!mood || !selectedTrackOption || !craving) return;

		const wasEditing = isEditingToday;
		const alreadyCheckedInBefore = hasCheckedInToday;
		const priorStreak = currentStreakDays;
		const brokeActiveGoal =
			!selectedTrackOption.stayedSugarFree && progress.activeGoal !== null;

		const ok = submitCheckIn({
			stayedSugarFree: selectedTrackOption.stayedSugarFree,
			mood,
			craving,
		});

		if (!ok) return;

		if (!selectedTrackOption.stayedSugarFree) {
			setBrokenStreakDays(priorStreak);
		}
		setDidBreakGoal(brokeActiveGoal || !selectedTrackOption.stayedSugarFree);
		setEarnedXpThisSubmit(alreadyCheckedInBefore ? 0 : 10);
		setWasUpdatedSubmit(wasEditing || alreadyCheckedInBefore);
		setShowBreakConfirmation(false);
		setIsEditingToday(false);
		setCompleted(true);
		if (wasEditing) {
			showToast("Check-in updated!");
		}
	}

	function handleNextOrSubmit() {
		if (!canContinue) return;

		if (step < 3) {
			setStep((prev) => (prev + 1) as 1 | 2 | 3);
			return;
		}

		if (isBreakingGoal) {
			setShowBreakConfirmation(true);
			return;
		}

		finalizeCheckIn();
	}

	function handleStepBack() {
		if (step > 1) {
			setStep((prev) => (prev - 1) as 1 | 2 | 3);
		}
	}

	if (!completed && !isEditingToday && hasCheckedInToday && todaysCheckIn) {
		const hadDifficultDay = !todaysCheckIn.stayedSugarFree;

		return (
			<PageLayout
				title={
					<>
						Daily <span className="text-(--color-heading)">Check-In</span>
					</>
				}
				subtitle="One check-in per day keeps your log clean."
			>
				<LayoutSection
					label="Already checked in"
					badgeVariant="champagne"
					variant="emeraldInk"
				>
					<div className="flex items-center gap-3">
						<img
							src={hadDifficultDay ? "/images/sad.png" : "/images/happy_waving.png"}
							alt={
								hadDifficultDay
									? "Sugar comforting you"
									: "Sugar waving happily"
							}
							className="h-24 w-24 shrink-0 object-contain"
						/>
						<SpeechBubble
							variant="champagne"
							tail="left"
							className="max-w-md flex-1"
						>
							<p className="font-extrabold">
								{hadDifficultDay
									? "Today's check-in is logged."
									: "You're all checked in today!"}
							</p>
							<p className="mt-1">
								{hadDifficultDay
									? "Every reset is a fresh start, not a failure. Start a new period whenever you're ready, or update today's log if anything changed."
									: `Come back tomorrow for your next check-in and +${todaysCheckIn.xpEarned} XP, or update today's log if anything changed.`}
							</p>
						</SpeechBubble>
					</div>

					<div className="mt-6 flex flex-wrap items-center justify-end gap-2.5">
						<Button
							type="button"
							variant="secondary"
							onClick={handleStartUpdateCheckIn}
						>
							UPDATE CHECK-IN
						</Button>
						{hadDifficultDay ? (
							<Button to="/start" variant="primary">
								START NEW GOAL
							</Button>
						) : (
							<Button to="/" variant="primary">
								BACK TO HOME
							</Button>
						)}
					</div>
				</LayoutSection>
			</PageLayout>
		);
	}

	if (completed && selectedTrackOption) {
		const wasBroken = didBreakGoal;
		const displayedStreak = wasBroken ? brokenStreakDays : currentStreakDays;

		return (
			<CheckInComplete
				wasBroken={wasBroken}
				wasUpdated={wasUpdatedSubmit}
				xpEarned={earnedXpThisSubmit}
				displayedStreak={displayedStreak}
				effectiveBestStreak={effectiveBestStreak}
				totalXp={progress.totalXp}
			/>
		);
	}

	return (
		<PageLayout
			title={
				<>
					Daily <span className="text-(--color-heading)">Check-In</span>
				</>
			}
		>
			<div className="flex items-center gap-3">
				{step === 1 ? (
					<Button
						to="/"
						size="icon"
						variant="secondary"
						ariaLabel="Back to home"
					>
						<BackArrowIcon />
					</Button>
				) : (
					<Button
						type="button"
						size="icon"
						variant="secondary"
						onClick={handleStepBack}
						ariaLabel="Previous step"
					>
						<BackArrowIcon />
					</Button>
				)}

				<StepProgressBar currentStep={step} className="flex-1" />
			</div>

			{step === 1 && (
				<LayoutSection
					label="Step 1 · Mood"
					badgeVariant="champagne"
					variant="emeraldInk"
				>
					<h2 className="text-lg font-black text-white">
						How are you feeling today?
					</h2>
					<p className="mt-1 text-sm text-white/80">
						There are no right or wrong answers.
					</p>

					<div className="mt-4 grid grid-cols-2 gap-3">
						{MOOD_OPTIONS.map((opt) => (
							<ChoiceCard
								key={opt.value}
								imageSrc={opt.image}
								imageAlt={`Sugar looking ${opt.label.toLowerCase()}`}
								label={opt.label}
								selected={mood === opt.value}
								onClick={() => setMood(opt.value)}
							/>
						))}
					</div>

					<div className="mt-6 flex justify-end">
						<Button
							type="button"
							variant="primary"
							disabled={!canContinue}
							onClick={handleNextOrSubmit}
						>
							CONTINUE
						</Button>
					</div>
				</LayoutSection>
			)}

			{step === 2 && (
				<LayoutSection
					label="Step 2 · Sugar goal"
					badgeVariant="champagne"
					variant="emeraldInk"
				>
					<h2 className="text-lg font-black text-white">
						Did you stay on track today?
					</h2>
					<p className="mt-1 text-sm text-white/80">
						Be honest. One difficult day doesn&apos;t erase your progress.
					</p>

					<div className="mt-4 grid grid-cols-3 gap-2.5">
						{TRACK_OPTIONS.map((opt) => (
							<ChoiceCard
								key={opt.value}
								imageSrc={opt.image}
								imageAlt={`Sugar for ${opt.label.toLowerCase()}`}
								label={opt.label}
								selected={trackChoice === opt.value}
								onClick={() => setTrackChoice(opt.value)}
							/>
						))}
					</div>

					<div className="mt-6 flex justify-end">
						<Button
							type="button"
							variant="primary"
							disabled={!canContinue}
							onClick={handleNextOrSubmit}
						>
							CONTINUE
						</Button>
					</div>
				</LayoutSection>
			)}

			{step === 3 && (
				<LayoutSection
					label="Step 3 · Cravings"
					badgeVariant="champagne"
					variant="emeraldInk"
				>
					<h2 className="text-lg font-black text-white">
						Any cravings today?
					</h2>
					<p className="mt-1 text-sm text-white/80">
						Understanding your cravings helps you understand your habits.
					</p>

					<div className="mt-4 grid grid-cols-3 gap-2.5">
						{CRAVING_OPTIONS.map((opt) => (
							<ChoiceCard
								key={opt.value}
								imageSrc={opt.image}
								imageAlt={`Sugar for ${opt.label.toLowerCase()} cravings`}
								label={opt.label}
								selected={craving === opt.value}
								onClick={() => setCraving(opt.value)}
							/>
						))}
					</div>

					<div className="mt-6 flex justify-end">
						<Button
							type="button"
							variant="primary"
							disabled={!canContinue}
							onClick={handleNextOrSubmit}
						>
							{isEditingToday ? "SAVE CHANGES" : "COMPLETE CHECK-IN"}
						</Button>
					</div>
				</LayoutSection>
			)}

			{showBreakConfirmation && (
				<BreakStreakConfirmation
					onCancel={() => setShowBreakConfirmation(false)}
					onConfirm={finalizeCheckIn}
				/>
			)}
		</PageLayout>
	);
}

export default CheckIn;