import { motion, useReducedMotion } from "motion/react";

import { LayoutSection } from "../PageLayout";
import Button from "../Button";
import ChoiceCard from "../ChoiceCard";
import { GOAL_OPTIONS } from "../../constants/goalOptions";

interface GoalSetupStepProps {
  profileName: string;
  onProfileNameChange: (name: string) => void;
  onNameBlur: () => void;
  isNameInvalid: boolean;
  goalDays: number | null;
  onGoalDaysChange: (days: number) => void;
  canContinue: boolean;
  onContinue: () => void;
}

function GoalSetupStep({
  profileName,
  onProfileNameChange,
  onNameBlur,
  isNameInvalid,
  goalDays,
  onGoalDaysChange,
  canContinue,
  onContinue,
}: GoalSetupStepProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <LayoutSection label="Step 2 · Your goal">
      <div className="space-y-3">
        <div className="space-y-2">
          <label
            htmlFor="profile-name"
            className="block text-sm font-bold text-(--color-bg-light)"
          >
            Your name <span aria-hidden="true">*</span>
          </label>

          <input
            id="profile-name"
            type="text"
            required
            aria-required="true"
            aria-invalid={isNameInvalid}
            aria-describedby={isNameInvalid ? "profile-name-error" : undefined}
            value={profileName}
            onChange={(event) => onProfileNameChange(event.target.value)}
            onBlur={onNameBlur}
            placeholder="What's your name?"
            maxLength={40}
            className={`w-full cursor-text rounded-xl border-2 bg-(--color-bg-light) px-3.5 py-2.5 text-sm font-semibold text-(--color-text-dark) shadow-[inset_0_2px_0_var(--color-shadow)] placeholder:font-normal placeholder:text-(--color-text-dark)/80 focus:outline-none focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-(--color-focus) ${
              isNameInvalid
                ? "border-(--color-danger)"
                : "border-(--color-border-dark)"
            }`}
          />

          {isNameInvalid && (
            <p
              id="profile-name-error"
              role="alert"
              className="text-xs font-semibold text-(--color-bg-light)"
            >
              Please enter your name before starting your Sweet Escape!
            </p>
          )}
        </div>

        <div>
          <h2 className="mt-4 text-lg font-black text-(--color-bg-light)">
            Choose your sugar-free goal
          </h2>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3"
            role="group"
            aria-label="Choose your sugar-free goal"
          >
            {GOAL_OPTIONS.map((days) => (
              <ChoiceCard
                key={days}
                label={`${days} days`}
                selected={goalDays === days}
                onClick={() => onGoalDaysChange(days)}
              />
            ))}
          </motion.div>
        </div>

        <div className="flex justify-end pt-3">
          <Button
            type="button"
            variant="primary"
            disabled={!canContinue}
            onClick={onContinue}
          >
            CONTINUE
          </Button>
        </div>
      </div>
    </LayoutSection>
  );
}

export default GoalSetupStep;