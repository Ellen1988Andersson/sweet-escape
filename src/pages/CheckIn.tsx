import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Icon } from "@iconify/react";
import { motion } from "motion/react";

import PageLayout, { LayoutSection } from "../components/PageLayout";
import Button from "../components/Button";
import SpeechBubble from "../components/SpeechBubble";
import { useProgress } from "../hooks/useProgress";
import type { CravingLevel, MoodLevel } from "../types/tracker";

type TrackStatusChoice = "on-track" | "a-little" | "not-today";

interface ChoiceCardProps {
	imageSrc: string;
	imageAlt: string;
	label: string;
	selected: boolean;
	onClick: () => void;
}

function BackArrowIcon() {
	return (
		<Icon
			icon="solar:alt-arrow-left-bold"
			width={24}
			height={24}
			className="text-white filter-[drop-shadow(0_2px_0_#9E4E0D)_drop-shadow(-1px_-1px_0_#9E4E0D)_drop-shadow(1px_-1px_0_#9E4E0D)_drop-shadow(-1px_1px_0_#9E4E0D)_drop-shadow(1px_1px_0_#9E4E0D)]"
			aria-hidden="true"
		/>
	);
}

function ChoiceCard({
	imageSrc,
	imageAlt,
	label,
	selected,
	onClick,
}: ChoiceCardProps) {
	return (
		<button
			type="button"
			onClick={onClick}
			aria-pressed={selected}
			className={`flex flex-col items-center justify-between gap-2.5 rounded-3xl border-2 border-b-[5px] p-3.5 text-center transition-all active:translate-y-0.5 active:border-b-2 ${
				selected
					? "border-[#115E02] bg-linear-to-b from-[#E8FBE0] to-[#CBEFBF] text-[#1E3D34] shadow-[inset_0_2px_0_rgba(255,255,255,0.85),0_6px_14px_rgba(17,94,2,0.18)]"
					: "border-[#C7B99E] bg-linear-to-b from-[#FCFBF7] to-[#EFE9DC] text-[#24483D] shadow-[inset_0_2px_0_rgba(255,255,255,0.9),0_4px_10px_rgba(36,72,61,0.08)] hover:border-[#96BCA6] hover:bg-linear-to-b hover:from-[#E7F3EB] hover:to-[#CDE3D5]"
			}`}
		>
			<img
				src={imageSrc}
				alt={imageAlt}
				className="h-20 w-20 object-contain"
			/>
			<span className="text-sm font-extrabold leading-snug">{label}</span>
		</button>
	);
}

const MOOD_OPTIONS: Array<{
	value: MoodLevel;
	label: string;
	image: string;
}> = [
	{
		value: "great",
		label: "Great",
		image: "/images/excited.png",
	},
	{
		value: "good",
		label: "Good",
		image: "/images/happy_waving.png",
	},
	{
		value: "okay",
		label: "Okay",
		image: "/images/peekaboo.png",
	},
	{
		value: "struggling",
		label: "Struggling",
		image: "/images/sad.png",
	},
];

const TRACK_OPTIONS: Array<{
	value: TrackStatusChoice;
	label: string;
	stayedSugarFree: boolean;
	image: string;
}> = [
	{
		value: "on-track",
		label: "Stayed on track",
		stayedSugarFree: true,
		image: "/images/determined.png",
	},
	{
		value: "a-little",
		label: "Had a little",
		stayedSugarFree: false,
		image: "/images/grumpy.png",
	},
	{
		value: "not-today",
		label: "Not today",
		stayedSugarFree: false,
		image: "/images/sleepy.png",
	},
];

const CRAVING_OPTIONS: Array<{
	value: CravingLevel;
	label: string;
	image: string;
}> = [
	{
		value: "none",
		label: "None",
		image: "/images/love.png",
	},
	{
		value: "a-little",
		label: "A little",
		image: "/images/peekaboo.png",
	},
	{
		value: "a-lot",
		label: "A lot",
		image: "/images/craving.png",
	},
];

function CheckIn() {
	const [searchParams] = useSearchParams();
	const editParam = searchParams.get("edit") === "true";

	const {
		progress,
		hasCheckedInToday,
		todaysCheckIn,
		currentStreakDays,
		effectiveBestStreak,
		submitCheckIn,
	} = useProgress();

	const [step, setStep] = useState<1 | 2 | 3>(1);
	const [mood, setMood] = useState<MoodLevel | null>(null);
	const [trackChoice, setTrackChoice] = useState<TrackStatusChoice | null>(
		null,
	);
	const [craving, setCraving] = useState<CravingLevel | null>(null);

	const [isEditingToday, setIsEditingToday] = useState(false);
	const [completed, setCompleted] = useState(false);
	const [showBreakConfirmation, setShowBreakConfirmation] = useState(false);
	const [brokenStreakDays, setBrokenStreakDays] = useState(0);

	useEffect(() => {
		if (editParam && todaysCheckIn && !completed && !isEditingToday) {
			setMood(todaysCheckIn.mood);
			setTrackChoice(todaysCheckIn.stayedSugarFree ? "on-track" : "a-little");
			setCraving(todaysCheckIn.craving);
			setStep(1);
			setIsEditingToday(true);
		}
	}, [editParam, todaysCheckIn, completed, isEditingToday]);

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

		const priorStreak = currentStreakDays;
		const ok = submitCheckIn({
			stayedSugarFree: selectedTrackOption.stayedSugarFree,
			mood,
			craving,
		});

		if (!ok) return;

		if (!selectedTrackOption.stayedSugarFree) {
			setBrokenStreakDays(priorStreak);
		}
		setShowBreakConfirmation(false);
		setIsEditingToday(false);
		setCompleted(true);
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

	// Already checked in today
	if (!completed && !isEditingToday && hasCheckedInToday && todaysCheckIn) {
		return (
			<PageLayout
				title={
					<>
						Daily <span className="text-[#B85414]">Check-In</span>
					</>
				}
				subtitle="One check-in per day keeps your log clean."
			>
				<LayoutSection
					label="Already checked in"
					badgeVariant="teal"
					variant="sand"
				>
					<div className="flex items-center gap-3">
						<img
							src="/images/happy_waving.png"
							alt="Sugar waving happily"
							className="h-24 w-24 shrink-0 object-contain"
						/>
						<SpeechBubble variant="white" tail="left">
							<p className="font-extrabold">You&apos;re all checked in today!</p>
							<p className="mt-1 font-medium text-[#566B60]">
								Come back tomorrow for your next check-in and +
								{todaysCheckIn.xpEarned} XP, or update today&apos;s log if
								anything changed.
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
						<Button to="/" variant="primary">
							BACK TO HOME
						</Button>
					</div>
				</LayoutSection>
			</PageLayout>
		);
	}

	// Result view after completing today's check-in
	if (completed && selectedTrackOption) {
		const wasBroken =
			!selectedTrackOption.stayedSugarFree && brokenStreakDays > 0;
		const displayedStreak = wasBroken ? brokenStreakDays : currentStreakDays;

		return (
			<motion.div
				initial={{ opacity: 0, y: 12 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.35 }}
			>
				<PageLayout
					title={
						<>
							Check-In <span className="text-[#B85414]">Complete!</span>
						</>
					}
					subtitle={
						wasBroken
							? "Your previous streak has been saved in your progress history."
							: undefined
					}
				>
					<LayoutSection
						label="Today's check-in"
						badgeVariant={wasBroken ? "terracotta" : "amber"}
						variant="sand"
					>
						<div className="grid grid-cols-2 gap-3">
							<div className="rounded-2xl border-2 border-b-4 border-[#132922] bg-linear-to-b from-[#2E5B4D] to-[#1E3D34] p-4 text-white shadow-[inset_0_2px_0_rgba(255,255,255,0.18)]">
								<p className="text-[11px] font-black uppercase tracking-wider text-white/75">
									{wasBroken ? "Previous streak" : "Current streak"}
								</p>
								<p className="mt-1.5 text-3xl font-black leading-none">
									{displayedStreak} {displayedStreak === 1 ? "day" : "days"}
								</p>
								<p className="mt-1.5 text-xs font-semibold text-white/80">
									Best streak: {effectiveBestStreak}{" "}
									{effectiveBestStreak === 1 ? "day" : "days"}
								</p>
							</div>

							<div className="rounded-2xl border-2 border-b-4 border-[#132922] bg-linear-to-b from-[#2E5B4D] to-[#1E3D34] p-4 text-white shadow-[inset_0_2px_0_rgba(255,255,255,0.18)]">
								<p className="text-[11px] font-black uppercase tracking-wider text-white/75">
									Today&apos;s reward
								</p>
								<p className="mt-1.5 text-3xl font-black leading-none text-[#FFE066]">
									+10 XP
								</p>
								<p className="mt-1.5 text-xs font-semibold text-white/80">
									Total: {progress.totalXp} XP
								</p>
							</div>
						</div>

						<div className="mt-6 flex flex-col items-center text-center">
							<SpeechBubble
								variant={wasBroken ? "white" : "teal"}
								tail="bottom"
								className="w-full max-w-md text-center"
							>
								<p className="text-base font-black">
									{wasBroken
										? "Your streak has ended."
										: "Woohoo! Nice work showing up for yourself today."}
								</p>
								<p className="mt-1 text-sm font-medium leading-relaxed">
									{wasBroken
										? "You had a difficult day, but your progress hasn't disappeared."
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

	return (
		<PageLayout
			title={
				<>
					Daily <span className="text-[#B85414]">Check-In</span>
				</>
			}
		>
			{/* Top bar with back button & step indicator */}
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

				<div className="flex flex-1 gap-2">
					{[1, 2, 3].map((item) => (
						<div
							key={item}
							className={`h-2.5 flex-1 rounded-full transition-colors ${
								item <= step ? "bg-[#24483D]" : "bg-[#DFD7C5]"
							}`}
						/>
					))}
				</div>
			</div>

			{/* Step 1: Mood */}
			{step === 1 && (
				<LayoutSection
					label="Step 1 · Mood"
					badgeVariant="amber"
					variant="sand"
				>
					<h2 className="text-lg font-black text-[#24483D]">
						How are you feeling today?
					</h2>
					<p className="mt-1 text-sm text-[#566B60]">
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

			{/* Step 2: Stayed on track */}
			{step === 2 && (
				<LayoutSection
					label="Step 2 · Sugar goal"
					badgeVariant="amber"
					variant="sand"
				>
					<h2 className="text-lg font-black text-[#24483D]">
						Did you stay on track today?
					</h2>
					<p className="mt-1 text-sm text-[#566B60]">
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

			{/* Step 3: Cravings */}
			{step === 3 && (
				<LayoutSection
					label="Step 3 · Cravings"
					badgeVariant="amber"
					variant="sand"
				>
					<h2 className="text-lg font-black text-[#24483D]">
						Any cravings today?
					</h2>
					<p className="mt-1 text-sm text-[#566B60]">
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

			{/* Confirmation dialog when ending an active goal */}
			{showBreakConfirmation && (
				<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
					<div
						role="dialog"
						aria-modal="true"
						aria-labelledby="break-streak-modal-title"
						className="w-full max-w-sm rounded-3xl border-2 border-[#BFB299] bg-linear-to-b from-[#F4EFE4] to-[#E2D9C6] p-6 text-center shadow-2xl"
					>
						<img
							src="/images/sad.png"
							alt="Sugar with a caring expression"
							className="mx-auto h-20 w-20 object-contain"
						/>
						<h3
							id="break-streak-modal-title"
							className="mt-3 text-xl font-black text-[#24483D]"
						>
							End your current streak?
						</h3>
						<p className="mt-2 text-sm text-[#566B60]">
							Your current streak will end, but your progress will be saved.
							You can start a new goal whenever you&apos;re ready.
						</p>
						<div className="mt-6 flex justify-end gap-2.5">
							<Button
								type="button"
								variant="secondary"
								onClick={() => setShowBreakConfirmation(false)}
							>
								GO BACK
							</Button>
							<Button
								type="button"
								variant="primary"
								onClick={finalizeCheckIn}
							>
								END STREAK
							</Button>
						</div>
					</div>
				</div>
			)}
		</PageLayout>
	);
}

export default CheckIn;