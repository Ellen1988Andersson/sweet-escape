import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import PageLayout, { LayoutSection } from "../components/PageLayout";
import Button from "../components/Button";
import AppIcon from "../components/AppIcon";
import StepProgressBar from "../components/StepProgressBar";

import StartIntro from "../components/start/StartIntro";
import GoalSetupStep from "../components/start/GoalSetupStep";
import StartDateStep from "../components/start/StartDateStep";

import { useProgress } from "../hooks/useProgress";

function Start() {
  const navigate = useNavigate();
  const { progress, startGoal, showToast } = useProgress();

  const activeGoal = progress.activeGoal;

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
        <LayoutSection label="In progress" className="space-y-4">
          <h2 className="text-xl font-bold text-(--color-bg-light)">
            {activeGoal.targetDays}-day sugar-free goal
          </h2>

          <p className="text-sm leading-relaxed text-(--color-bg-light)">
            You can only have one active goal at a time. Complete your current
            goal or adjust it on your Profile page. You can end it under Change
            Goal to start a new one.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Button to="/" variant="primary">
              GO BACK
            </Button>

            <Button to="/profile" variant="secondary">
              GO TO PROFILE
            </Button>
          </div>
        </LayoutSection>
      </PageLayout>
    );
  }

  const pageTitle =
    step === 1 ? (
      <>Start your Sweet Escape</>
    ) : step === 2 ? (
      <>What's your goal?</>
    ) : (
      <>When do we START?</>
    );

  return (
    <PageLayout title={pageTitle}>
      <div
        ref={stepFocusRef}
        tabIndex={-1}
        className="flex items-center gap-3 outline-none"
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
            className="text-(--color-text-dark)! drop-shadow-none!"
          />
        </Button>

        <StepProgressBar currentStep={step} className="flex-1" />
      </div>

      {step === 1 && <StartIntro onContinue={() => changeStep(2)} />}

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