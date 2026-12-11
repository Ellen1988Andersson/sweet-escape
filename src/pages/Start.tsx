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
      <PageLayout
        title="Goal already active"
        subtitle="Finish or cancel your current challenge before starting a new one."
      >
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
        Start your <span className="text-[#064E3B]">Sweet Escape</span>
      </>
    ) : step === 2 ? (
      <>
        What&apos;s your <span className="text-[#064E3B]">GOAL?</span>
      </>
    ) : (
      <>
        When do we <span className="text-[#064E3B]">START?</span>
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
          <Icon
            icon="solar:alt-arrow-left-bold"
            width={24}
            height={24}
            className="text-white"
            aria-hidden="true"
          />
        </Button>

        <span className="text-xs font-semibold tracking-wide text-[#064E3B] uppercase">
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
            className={`h-1.5 flex-1 rounded-full transition-colors ${
              item <= step ? "bg-[#064E3B]" : "bg-[#F8E7C9]"
            }`}
          />
        ))}
      </div>

      {step === 1 && (
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <img
              src="/images/sugar-coach.webp"
              alt="Sugar, your little coach"
              className="h-24 w-24 shrink-0 object-contain"
            />
            <SpeechBubble
              variant="champagne"
              tail="left"
              className="max-w-md flex-1"
            >
              <p className="font-extrabold">Hey, I&apos;m Sugar!</p>
              <p className="mt-1">
                Having a craving? Don&apos;t eat it, share it with me!
              </p>
              <p className="mt-1 font-extrabold">
                Let&apos;s beat those cravings!
              </p>
            </SpeechBubble>
          </div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-3"
          >
            <Card
              variant="emeraldInk"
              className="flex items-center gap-4 px-5 py-4"
            >
              <Icon
                icon="solar:fire-bold"
                width={26}
                height={26}
                className="shrink-0 text-[#F8E7C9]"
                aria-hidden="true"
              />

              <div>
                <h2 className="text-sm font-bold text-white">
                  Track your streak
                </h2>
                <p className="mt-0.5 text-sm leading-5 text-white/80">
                  Every completed day past midnight counts toward your streak.
                </p>
              </div>
            </Card>

            <Card
              variant="emeraldInk"
              className="flex items-center gap-4 px-5 py-4"
            >
              <Icon
                icon="solar:check-circle-bold"
                width={26}
                height={26}
                className="shrink-0 text-[#F8E7C9]"
                aria-hidden="true"
              />

              <div>
                <h2 className="text-sm font-bold text-white">
                  Check in daily
                </h2>
                <p className="mt-0.5 text-sm leading-5 text-white/80">
                  Reflect on your mood, progress, and cravings.
                </p>
              </div>
            </Card>

            <Card
              variant="emeraldInk"
              className="flex items-center gap-4 px-5 py-4"
            >
              <Icon
                icon="solar:stars-bold"
                width={26}
                height={26}
                className="shrink-0 text-[#F8E7C9]"
                aria-hidden="true"
              />

              <div>
                <h2 className="text-sm font-bold text-white">
                  Earn XP as you go
                </h2>
                <p className="mt-0.5 text-sm leading-5 text-white/80">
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

      {step === 2 && (
        <div className="space-y-6">
          <Card variant="emeraldInk" className="space-y-2 p-4">
            <label
              htmlFor="profile-name"
              className="block text-sm font-bold text-white"
            >
              Your name{" "}
              <span className="text-[#F8E7C9]" aria-hidden="true">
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
              className={`w-full rounded-xl border-2 bg-white px-3.5 py-2.5 text-sm font-semibold text-[#064E3B] shadow-[inset_0_2px_0_rgba(6,78,59,0.08)] placeholder:font-normal placeholder:text-[#064E3B]/55 focus:outline-none ${
                isNameInvalid
                  ? "border-[#FF4696] focus:border-[#FF4696]"
                  : "border-[#032E23] focus:border-[#064E3B]"
              }`}
            />

            {isNameInvalid && (
              <p
                id="profile-name-error"
                role="alert"
                className="text-xs font-semibold text-[#F8E7C9]"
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
                  onClick={() => setGoalDays(days)}
                  aria-pressed={selected}
                  className={`flex min-h-15 items-center justify-between gap-2 rounded-2xl border-2 border-b-4 px-4 py-3 text-left transition-all active:translate-y-0.5 active:border-b-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B] ${
                    selected
                      ? "border-[#032E23] bg-[#F8E7C9] text-[#064E3B] shadow-[inset_0_2px_0_rgba(255,255,255,0.85)]"
                      : "border-[#032E23] bg-white text-[#064E3B] shadow-[inset_0_2px_0_rgba(255,255,255,0.9)] hover:bg-[#F8E7C9]/60"
                  }`}
                >
                  <span className="flex items-baseline gap-1.5">
                    <span className="text-2xl font-bold text-[#064E3B]">
                      {days}
                    </span>
                    <span className="text-sm font-medium text-[#064E3B]/80">
                      days
                    </span>
                  </span>

                  {selected && (
                    <Icon
                      icon="solar:check-circle-bold"
                      width={20}
                      height={20}
                      className="shrink-0 text-[#064E3B]"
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

      {step === 3 && (
        <div className="space-y-6">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-5"
          >
            <Card variant="emeraldInk" className="space-y-3 p-4">
              <span className="block text-sm font-bold text-white">
                Have you had any sugar or snacks today?
              </span>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setHadSugarToday(false)}
                  aria-pressed={!hadSugarToday}
                  className={`flex items-center justify-between gap-2 rounded-2xl border-2 border-b-4 px-4 py-3.5 text-left transition-all active:translate-y-0.5 active:border-b-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B] ${
                    !hadSugarToday
                      ? "border-[#032E23] bg-[#F8E7C9] text-[#064E3B] shadow-[inset_0_2px_0_rgba(255,255,255,0.9)]"
                      : "border-[#032E23] bg-white text-[#064E3B] hover:bg-[#F8E7C9]/60"
                  }`}
                >
                  <span className="text-sm font-bold text-[#064E3B]">
                    No, start today
                  </span>

                  {!hadSugarToday && (
                    <Icon
                      icon="solar:check-circle-bold"
                      width={20}
                      height={20}
                      className="shrink-0 text-[#064E3B]"
                      aria-hidden="true"
                    />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setHadSugarToday(true)}
                  aria-pressed={hadSugarToday}
                  className={`flex items-center justify-between gap-2 rounded-2xl border-2 border-b-4 px-4 py-3.5 text-left transition-all active:translate-y-0.5 active:border-b-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B] ${
                    hadSugarToday
                      ? "border-[#032E23] bg-[#F8E7C9] text-[#064E3B] shadow-[inset_0_2px_0_rgba(255,255,255,0.9)]"
                      : "border-[#032E23] bg-white text-[#064E3B] hover:bg-[#F8E7C9]/60"
                  }`}
                >
                  <span className="text-sm font-bold text-[#064E3B]">
                    Yes, start tomorrow
                  </span>

                  {hadSugarToday && (
                    <Icon
                      icon="solar:check-circle-bold"
                      width={20}
                      height={20}
                      className="shrink-0 text-[#064E3B]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              </div>
            </Card>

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
              <SpeechBubble
                variant="champagne"
                tail="left"
                className="max-w-md flex-1"
              >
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
              className="rounded-xl border-2 border-[#130922] bg-[#FF4696] px-4 py-3 text-sm font-bold text-[#1E1033]"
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