import { motion, useReducedMotion } from "motion/react";

import { LayoutSection } from "../PageLayout";
import Button from "../Button";
import AppIcon from "../AppIcon";

interface StartIntroProps {
  onContinue: () => void;
}

function StartIntro({ onContinue }: StartIntroProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="space-y-6">
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="space-y-3"
      >
        <LayoutSection as="div" className="flex items-center gap-4 px-5 py-4">
          <AppIcon icon="solar:fire-bold" size={26} />

          <div>
            <h2 className="text-sm font-bold text-(--color-bg-light)">
              Track your streak
            </h2>
            <p className="mt-0.5 text-sm leading-5 text-(--color-bg-light)">
              Your streak increases each day at midnight, as long as you stay
              sugar-free.
            </p>
          </div>
        </LayoutSection>

        <LayoutSection as="div" className="flex items-center gap-4 px-5 py-4">
          <AppIcon icon="fa6-solid:check" size={18} />

          <div>
            <h2 className="text-sm font-bold text-(--color-bg-light)">
              Check in daily
            </h2>
            <p className="mt-0.5 text-sm leading-5 text-(--color-bg-light)">
              Reflect on your mood, progress, and cravings.
            </p>
          </div>
        </LayoutSection>

        <LayoutSection as="div" className="flex items-center gap-4 px-5 py-4">
          <AppIcon icon="solar:stars-bold" size={26} />

          <div>
            <h2 className="text-sm font-bold text-(--color-bg-light)">
              Earn XP as you go
            </h2>
            <p className="mt-0.5 text-sm leading-5 text-(--color-bg-light)">
              XP are points you earn every time you complete a daily check-in.
              Collect points to track your progress and reach new levels!
            </p>
          </div>
        </LayoutSection>
      </motion.div>

      <div className="flex justify-end pt-1">
        <Button type="button" variant="primary" onClick={onContinue}>
          LET&apos;S GO
        </Button>
      </div>
    </div>
  );
}

export default StartIntro;