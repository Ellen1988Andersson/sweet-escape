import { motion, useReducedMotion } from "motion/react";

import { LayoutSection } from "../PageLayout";
import Button from "../Button";
import ChoiceCard from "../ChoiceCard";
import SpeechBubble from "../SpeechBubble";

interface StartDateStepProps {
  hadSugarToday: boolean;
  onHadSugarTodayChange: (value: boolean) => void;
  errorMessage: string | null;
  canStart: boolean;
  onStart: () => void;
}

function StartDateStep({
  hadSugarToday,
  onHadSugarTodayChange,
  errorMessage,
  canStart,
  onStart,
}: StartDateStepProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <LayoutSection label="Step 3 · Start date">
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="space-y-5"
      >
        <div>
          <h2 className="text-lg font-black text-(--color-bg-light)">
            Have you had any sugar or snacks today?
          </h2>

          <div
            className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2"
            role="group"
            aria-label="Choose your goal start date"
          >
            <ChoiceCard
              label="No, start today"
              selected={!hadSugarToday}
              onClick={() => onHadSugarTodayChange(false)}
            />

            <ChoiceCard
              label="Yes, start tomorrow"
              selected={hadSugarToday}
              onClick={() => onHadSugarTodayChange(true)}
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <img
            src={
              hadSugarToday ? "/images/peekaboo.png" : "/images/confident.png"
            }
            alt={
              hadSugarToday
                ? "Sugar peeking in before your goal starts tomorrow"
                : "Sugar looking confident about starting your streak today"
            }
            className="h-24 w-24 shrink-0 object-contain"
          />

          <SpeechBubble tail="left" className="max-w-md flex-1">
            <p className="font-extrabold">
              {hadSugarToday
                ? "Your goal starts at 00:00 tomorrow! Fresh start ahead."
                : "Your streak counts from 00:00 today! Let's do this."}
            </p>
          </SpeechBubble>
        </div>

        {errorMessage && (
          <p
            role="alert"
            className="rounded-xl border-2 border-(--color-border-dark) bg-(--color-bg-dark) px-4 py-3 text-sm font-bold text-(--color-bg-light)"
          >
            {errorMessage}
          </p>
        )}

        <div className="flex justify-end pt-1">
          <Button
            type="button"
            variant="primary"
            disabled={!canStart}
            onClick={onStart}
          >
            START GOAL
          </Button>
        </div>
      </motion.div>
    </LayoutSection>
  );
}

export default StartDateStep;