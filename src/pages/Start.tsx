import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import PageLayout from "../components/PageLayout";
import Card from "../components/Card";
import Button from "../components/Button";
import AppIcon from "../components/AppIcon";

import StartIntro from "../components/start/StartIntro";
import GoalSetupStep from "../components/start/GoalSetupStep";
import StartDateStep from "../components/start/StartDateStep";

import { useProgress } from "../hooks/useProgress";
import useTheme from "../hooks/useTheme";

function Start() {
	const navigate = useNavigate();
	const { progress, startGoal, showToast } = useProgress();
	const { theme } = useTheme();

	const activeGoal = progress.activeGoal;
	const isViolet = theme === "violet";

	const [step, setStep] = useState<1 | 2 | 3>(1);
	const [goalDays, setGoalDays] = useState<number | null>(null);
	const [profileName, setProfileName] = useState<string>(
		progress.profileName ?? "",
	);
	const [hadSugarToday, setHadSugarToday] = useState<boolean>(false);
	const [nameTouched, setNameTouched] = useState<boolean>(false);
	const [errorMessage, setErrorMessage] = useState<string | null>(null);

	const stepFocusRef = useRef<HTMLDivElement>(null);
	const hasChangedStep = useRef(false);

	const trimmedName = profileName.trim();
	const isNameInvalid = nameTouched && trimmedName.length === 0;
	const canContinueStep2 = goalDays !== null && trimmedName.length > 0;

	useEffect(() => {
		if (hasChangedStep.current) {
			stepFocusRef.current?.focus();
		}
	}, [step]);

	function changeStep(nextStep: 1 | 2 | 3) {
		hasChangedStep.current = true;
		setErrorMessage(null);
		setStep(nextStep);
	}

	function handleContinueFromStep2() {
		setNameTouched(true);

		if (!canContinueStep2) {
			return;
		}

		changeStep(3);
	}

	function handleBack() {
		if (step === 3) {
			changeStep(2);
		} else if (step === 2) {
			changeStep(1);
		} else {
			navigate("/");
		}
	}

	function handleStart() {
		setNameTouched(true);

		if (trimmedName.length === 0 || goalDays === null) {
			return;
		}

		const saved = startGoal(goalDays, trimmedName, hadSugarToday);

		if (!saved) {
			setErrorMessage(
				"Could not save your goal in this browser. Please check storage permissions and try again.",
			);
			return;
		}

		showToast(`${goalDays}-day goal started!`, "solar:fire-bold");
		navigate("/");
	}

	if (activeGoal) {
		return (
			<PageLayout title="Goal already active">
				<Card
					variant="emeraldInk"
					badge="In progress"
					badgeVariant="champagne"
					className="space-y-4"
				>
					<h2 className="text-xl font-bold text-white">
						{activeGoal.targetDays}-day sugar-free goal
					</h2>

					<p className="text-sm leading-relaxed text-white/80">
						You can only have one active goal at a time. Complete your
						current goal or adjust it on your Profile page. You can end it
						under Change Goal to start a new one.
					</p>

					<div className="flex flex-wrap gap-3 pt-2">
						<Button to="/" variant="primary">
							GO BACK
						</Button>

						<Button to="/profile" variant="secondary">
							GO TO PROFILE
						</Button>
					</div>
				</Card>
			</PageLayout>
		);
	}

	const pageTitle =
		step === 1 ? (
			<>
				Start your <span className="text-(--color-heading)">Sweet Escape</span>
			</>
		) : step === 2 ? (
			<>
				What's your <span className="text-(--color-heading)">GOAL?</span>
			</>
		) : (
			<>
				When do we <span className="text-(--color-heading)">START?</span>
			</>
		);

	const pageSubtitle =
		step === 1
			? "Build healthier habits, stay motivated, and track your progress — one sugar-free day at a time."
			: step === 2
				? "Enter your name and choose a goal length that feels right for you."
				: "Let us know if you've already had sugar today so your start time is accurate.";

	return (
		<PageLayout title={pageTitle} subtitle={pageSubtitle}>
			<div
				ref={stepFocusRef}
				tabIndex={-1}
				className="flex items-center justify-between gap-3 outline-none"
			>
				<Button
					type="button"
					size="icon"
					variant="secondary"
					onClick={handleBack}
					ariaLabel={step > 1 ? "Previous step" : "Back to home"}
				>
					<AppIcon
						icon="solar:alt-arrow-left-bold"
						size={24}
						className="text-(--color-badge-text)! drop-shadow-none!"
					/>
				</Button>

				<span className="text-xs font-semibold tracking-wide text-(--color-heading) uppercase">
					Step {step} of 3
				</span>
			</div>

			<div
				role="group"
				aria-label={`Step ${step} of 3`}
				className="flex gap-2"
			>
				{[1, 2, 3].map((item) => (
					<div
						key={item}
						aria-hidden="true"
						className={`h-2.5 flex-1 rounded-full transition-colors ${
							item <= step
								? isViolet
									? "bg-[#FF4696]"
									: "bg-[#032E23]"
								: "bg-(--color-border)"
						}`}
					/>
				))}
			</div>

			{step === 1 && (
				<StartIntro onContinue={() => changeStep(2)} />
			)}

			{step === 2 && (
				<GoalSetupStep
					profileName={profileName}
					onProfileNameChange={setProfileName}
					onNameBlur={() => setNameTouched(true)}
					isNameInvalid={isNameInvalid}
					goalDays={goalDays}
					onGoalDaysChange={setGoalDays}
					canContinue={canContinueStep2}
					onContinue={handleContinueFromStep2}
				/>
			)}

			{step === 3 && (
				<StartDateStep
					hadSugarToday={hadSugarToday}
					onHadSugarTodayChange={setHadSugarToday}
					errorMessage={errorMessage}
					canStart={canContinueStep2}
					onStart={handleStart}
				/>
			)}
		</PageLayout>
	);
}

export default Start;