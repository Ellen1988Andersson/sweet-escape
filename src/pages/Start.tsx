import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { Icon } from "@iconify/react";

import PageLayout from "../components/PageLayout";
import Card from "../components/Card";
import Button from "../components/Button";
import SpeechBubble from "../components/SpeechBubble";
import { useProgress } from "../hooks/useProgress";

const GOAL_OPTIONS = [7, 30, 60, 90, 180, 365];

function Start() {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();
  const { progress, startGoal } = useProgress();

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

    navigate("/");
  }

  // Block starting a new goal while another goal is active
  if (activeGoal) {
    return (
      <PageLayout
        title="Goal already active"
        subtitle="Finish or cancel your current challenge before starting a new one."
      >
        <Card variant="sand" className="space-y-4">
          <span className="inline-block rounded-full bg-[#24483D] px-3 py-1 text-xs font-semibold tracking-wide text-white uppercase">
            In progress
          </span>

          <h2 className="text-xl font-bold text-[#24483D]">
            {activeGoal.targetDays}-day sugar-free goal
          </h2>

          <p className="text-sm leading-relaxed text-[#4F5D57]">
            You can only have one active goal at a time. Complete your current
            journey or end it on your Streak page before starting a new one.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Button to="/" variant="primary">
              GO BACK
            </Button>

            <Button to="/streak" variant="secondary">
              Go to Streak
            </Button>
          </div>
        </Card>
      </PageLayout>
    );
  }

  const pageTitle =
    step === 1 ? (
      <>
        Start your <span className="text-[#B85414]">Sweet Escape</span>
      </>
    ) : step === 2 ? (
      <>
        What&apos;s your <span className="text-[#B85414]">GOAL?</span>
      </>
    ) : (
      <>
        When do we <span className="text-[#B85414]">START?</span>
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
      {/* Top navigation & step counter */}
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
          <Icon
            icon="solar:alt-arrow-left-bold"
            width={24}
            height={24}
            className="text-white filter-[drop-shadow(0_2px_0_#9E4E0D)_drop-shadow(-1px_-1px_0_#9E4E0D)_drop-shadow(1px_-1px_0_#9E4E0D)_drop-shadow(-1px_1px_0_#9E4E0D)_drop-shadow(1px_1px_0_#9E4E0D)]"
            aria-hidden="true"
          />
        </Button>

        <span className="text-xs font-semibold tracking-wide text-[#4F5D57] uppercase">
          Step {step} of 3
        </span>
      </div>

      {/* Step progress bar */}
      <div
        role="group"
        aria-label={`Step ${step} of 3`}
        className="flex gap-2"
      >
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            aria-hidden="true"
            className={`h-1.5 flex-1 rounded-full transition-colors ${
              item <= step ? "bg-[#24483D]" : "bg-[#DCEBE1]"
            }`}
          />
        ))}
      </div>

      {/* STEP 1: Clean feature overview */}
      {step === 1 && (
        <div className="space-y-6">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-3"
          >
            <Card variant="sand" className="flex items-center gap-4 px-5 py-4">
              <Icon
                icon="solar:fire-bold"
                width={26}
                height={26}
                className="shrink-0 text-[#B56950]"
                aria-hidden="true"
              />

              <div>
                <h2 className="text-sm font-bold text-[#24483D]">
                  Track your streak
                </h2>
                <p className="mt-0.5 text-sm leading-5 text-[#4F5D57]">
                  Every completed day past midnight counts toward your streak.
                </p>
              </div>
            </Card>

            <Card variant="teal" className="flex items-center gap-4 px-5 py-4">
              <Icon
                icon="solar:check-circle-bold"
                width={26}
                height={26}
                className="shrink-0 text-[#24483D]"
                aria-hidden="true"
              />

              <div>
                <h2 className="text-sm font-bold text-[#24483D]">
                  Check in daily
                </h2>
                <p className="mt-0.5 text-sm leading-5 text-[#4F5D57]">
                  Reflect on your mood, progress, and cravings.
                </p>
              </div>
            </Card>

            <Card
              variant="sand"
              className="flex items-center gap-4 border-[#E2B76B] bg-linear-to-b from-[#FFFDF7] to-[#F7E8C8] px-5 py-4"
            >
              <Icon
                icon="solar:stars-bold"
                width={26}
                height={26}
                className="shrink-0 text-[#D49A32]"
                aria-hidden="true"
              />

              <div>
                <h2 className="text-sm font-bold text-[#24483D]">
                  Earn XP as you go
                </h2>
                <p className="mt-0.5 text-sm leading-5 text-[#4F5D57]">
                  Get rewarded for completing your daily check-ins.
                </p>
              </div>
            </Card>
          </motion.div>

          <div className="flex justify-end pt-1">
            <Button
              type="button"
              variant="primary"
              onClick={() => changeStep(2)}
            >
              CONTINUE
            </Button>
          </div>
        </div>
      )}

      {/* STEP 2: Name & Goal selection */}
      {step === 2 && (
        <div className="space-y-6">
          {/* Required name input */}
          <Card variant="sand" className="space-y-2 p-4">
            <label
              htmlFor="profile-name"
              className="block text-sm font-bold text-[#24483D]"
            >
              Your name{" "}
              <span className="text-[#8B2626]" aria-hidden="true">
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
              onChange={(e) => setProfileName(e.target.value)}
              onBlur={() => setNameTouched(true)}
              placeholder="What's your name?"
              maxLength={40}
              className={`w-full rounded-xl border-2 bg-white px-3.5 py-2.5 text-sm font-semibold text-[#24483D] shadow-[inset_0_2px_0_rgba(36,72,61,0.05)] placeholder:font-normal placeholder:text-[#7A857F] focus:outline-none ${
                isNameInvalid
                  ? "border-[#8B2626] focus:border-[#8B2626]"
                  : "border-[#CFC7B6] focus:border-[#24483D]"
              }`}
            />

            {isNameInvalid && (
              <p
                id="profile-name-error"
                role="alert"
                className="text-xs font-medium text-[#8B2626]"
              >
                Please enter your name before starting your Sweet Escape!
              </p>
            )}
          </Card>

          {/* Goal options grid */}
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
                  onClick={() => setGoalDays(days)}
                  aria-pressed={selected}
                  className={`flex min-h-15 items-center justify-between gap-2 rounded-2xl border-2 border-b-4 px-4 py-3 text-left transition-all active:translate-y-0.5 active:border-b-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24483D] ${
                    selected
                      ? "border-[#24483D] bg-linear-to-b from-[#E7F3EB] to-[#CDE3D5] shadow-[inset_0_2px_0_rgba(255,255,255,0.8)]"
                      : "border-[#CFC7B6] bg-linear-to-b from-white to-[#F5F2EA] shadow-[inset_0_2px_0_rgba(255,255,255,0.9)] hover:border-[#96BCA6]"
                  }`}
                >
                  <span className="flex items-baseline gap-1.5">
                    <span className="text-2xl font-bold text-[#24483D]">
                      {days}
                    </span>
                    <span className="text-sm font-medium text-[#4F5D57]">
                      days
                    </span>
                  </span>

                  {selected && (
                    <Icon
                      icon="solar:check-circle-bold"
                      width={20}
                      height={20}
                      className="shrink-0 text-[#24483D]"
                      aria-hidden="true"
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
              disabled={!canContinueStep2}
              onClick={handleContinueFromStep2}
            >
              CONTINUE
            </Button>
          </div>
        </div>
      )}

      {/* STEP 3: Sugar today & start time */}
      {step === 3 && (
        <div className="space-y-6">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-5"
          >
            <Card variant="teal" className="space-y-3 p-4">
              <span className="block text-sm font-bold text-[#24483D]">
                Have you had any sugar or snacks today?
              </span>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setHadSugarToday(false)}
                  aria-pressed={!hadSugarToday}
                  className={`flex items-center justify-between gap-2 rounded-2xl border-2 border-b-4 px-4 py-3.5 text-left transition-all active:translate-y-0.5 active:border-b-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24483D] ${
                    !hadSugarToday
                      ? "border-[#24483D] bg-linear-to-b from-white to-[#E7F3EB] shadow-[inset_0_2px_0_rgba(255,255,255,0.9)]"
                      : "border-[#96BCA6]/70 bg-white/80 hover:border-[#24483D] hover:bg-white"
                  }`}
                >
                  <span className="text-sm font-bold text-[#24483D]">
                    No, start today
                  </span>

                  {!hadSugarToday && (
                    <Icon
                      icon="solar:check-circle-bold"
                      width={20}
                      height={20}
                      className="shrink-0 text-[#24483D]"
                      aria-hidden="true"
                    />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setHadSugarToday(true)}
                  aria-pressed={hadSugarToday}
                  className={`flex items-center justify-between gap-2 rounded-2xl border-2 border-b-4 px-4 py-3.5 text-left transition-all active:translate-y-0.5 active:border-b-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24483D] ${
                    hadSugarToday
                      ? "border-[#9E4E0D] bg-linear-to-b from-[#FFFDF7] to-[#F7E8C8] shadow-[inset_0_2px_0_rgba(255,255,255,0.9)]"
                      : "border-[#96BCA6]/70 bg-white/80 hover:border-[#24483D] hover:bg-white"
                  }`}
                >
                  <span className="text-sm font-bold text-[#24483D]">
                    Yes, start tomorrow
                  </span>

                  {hadSugarToday && (
                    <Icon
                      icon="solar:check-circle-bold"
                      width={20}
                      height={20}
                      className="shrink-0 text-[#9E4E0D]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              </div>
            </Card>

            {/* Sugar confirming when the streak or goal starts */}
            <div className="flex items-center gap-3">
              <img
                src={
                  hadSugarToday
                    ? "/images/peekaboo.png"
                    : "/images/confident.png"
                }
                alt={
                  hadSugarToday
                    ? "Sugar peeking in before your goal starts tomorrow"
                    : "Sugar looking confident about starting your streak today"
                }
                className="h-24 w-24 shrink-0 object-contain"
              />
              <SpeechBubble variant="amber" tail="left" className="max-w-md flex-1">
                <p className="font-extrabold">
                  {hadSugarToday
                    ? "Your goal starts at 00:00 tomorrow! Fresh start ahead."
                    : "Your streak counts from 00:00 today! Let's do this."}
                </p>
              </SpeechBubble>
            </div>
          </motion.div>

          {errorMessage && (
            <p
              role="alert"
              className="rounded-xl bg-[#FDECEC] px-4 py-3 text-sm font-medium text-[#8B2626]"
            >
              {errorMessage}
            </p>
          )}

          <div className="flex justify-end pt-1">
            <Button
              type="button"
              variant="primary"
              disabled={!canContinueStep2}
              onClick={handleStart}
            >
              START GOAL
            </Button>
          </div>
        </div>
      )}
    </PageLayout>
  );
}

export default Start;