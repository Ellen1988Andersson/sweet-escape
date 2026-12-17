import { useState } from "react";
import { useSearchParams } from "react-router-dom";

import PageLayout, { LayoutSection } from "../components/PageLayout";
import Button from "../components/Button";
import SpeechBubble from "../components/SpeechBubble";
import AppIcon from "../components/AppIcon";
import StepProgressBar from "../components/StepProgressBar";
import ChoiceCard from "../components/ChoiceCard";
import CheckInComplete from "../components/check-in/CheckInComplete";
import BreakStreakConfirmation from "../components/check-in/BreakStreakConfirmation";
import NoActiveGoal from "../components/progress/NoActiveGoal";
import { useProgress } from "../hooks/useProgress";
import {
  MOOD_OPTIONS,
  TRACK_OPTIONS,
  CRAVING_OPTIONS,
} from "../constants/checkInOptions";
import type { TrackStatusChoice } from "../constants/checkInOptions";
import type { CravingLevel, MoodLevel } from "../types/tracker";
import { toLocalDateKey } from "../utils/date";

function BackArrowIcon() {
  return (
    <AppIcon
      icon="solar:alt-arrow-left-bold"
      size={24}
      className="text-(--color-text-dark)! drop-shadow-none!"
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
        : "had-sugar"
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
      setTrackChoice(todaysCheckIn.stayedSugarFree ? "on-track" : "had-sugar");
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
    if (!todaysCheckIn || !progress.activeGoal) return;

    setMood(todaysCheckIn.mood);
    setTrackChoice(todaysCheckIn.stayedSugarFree ? "on-track" : "had-sugar");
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

    if (brokeActiveGoal) {
      setBrokenStreakDays(priorStreak);
    }
    setDidBreakGoal(brokeActiveGoal);
    setEarnedXpThisSubmit(alreadyCheckedInBefore ? 0 : 10);
    setWasUpdatedSubmit(wasEditing || alreadyCheckedInBefore);
    setShowBreakConfirmation(false);
    setIsEditingToday(false);
    setCompleted(true);
    if (brokeActiveGoal && priorStreak > 0) {
      showToast(
        "Previous streak saved to your progress history!",
        "fa6-solid:check",
      );
    } else if (wasEditing) {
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

    const hasStartedNewGoalToday =
      hadDifficultDay &&
      progress.activeGoal !== null &&
      progress.activeGoal.id !== todaysCheckIn.goalId &&
      toLocalDateKey(new Date(progress.activeGoal.startDate)) ===
        todaysCheckIn.date;

    const sugarMessage = hasStartedNewGoalToday
      ? {
          image: "/images/confident.png",
          alt: "Sugar looking confident",
          heading: "Well, well... you said you had sugar today!",
          body: "I'll let it slide this time. But now that you've started a new goal, let's make it count. No more sneaky sugar, troublemaker!",
        }
      : hadDifficultDay
        ? {
            image: "/images/love.png",
            alt: "Sugar showing love and support",
            heading: "Today's check-in is logged.",
            body: "One rough day doesn't erase your progress. Take a breath and start a new goal whenever you're ready. I'll be right here!",
          }
        : {
            image: "/images/happy_waving.png",
            alt: "Sugar waving happily",
            heading: "You're all checked in today!",
            body: `Come back tomorrow for your next check-in and +${todaysCheckIn.xpEarned} XP, or update today's log if anything changed.`,
          };

    return (
      <PageLayout
        title="Daily Check-In"
        subtitle="One check-in per day keeps your log clean."
      >
        <LayoutSection label="Already checked in">
          <div className="flex items-center gap-3">
            <img
              src={sugarMessage.image}
              alt={sugarMessage.alt}
              className="h-24 w-24 shrink-0 object-contain"
            />
            <SpeechBubble tail="left" className="max-w-md flex-1">
              <p className="font-extrabold">{sugarMessage.heading}</p>
              <p className="mt-1">{sugarMessage.body}</p>
            </SpeechBubble>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5">
            {progress.activeGoal && (
              <Button
                type="button"
                variant="secondary"
                onClick={handleStartUpdateCheckIn}
              >
                UPDATE CHECK-IN
              </Button>
            )}

            {!progress.activeGoal ? (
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

  // Check-ins require an active goal.
  if (!progress.activeGoal) {
    return (
      <PageLayout
        title="Daily Check-In"
        subtitle="Check-ins are available while you have an active goal."
      >
        <NoActiveGoal />
      </PageLayout>
    );
  }

  return (
    <PageLayout title="Daily Check-In">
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
        <LayoutSection label="Step 1 · Mood">
          <h2 className="text-lg font-black text-(--color-bg-light)">
            How are you feeling today?
          </h2>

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
        <LayoutSection label="Step 2 · Sugar goal">
          <h2 className="text-lg font-black text-(--color-bg-light)">
            Did you stay on track today?
          </h2>

          <div className="mt-4 grid grid-cols-2 gap-3">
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
        <LayoutSection label="Step 3 · Cravings">
          <h2 className="text-lg font-black text-(--color-bg-light)">
            Any cravings today?
          </h2>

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