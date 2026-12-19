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
    <div className="space-y-4">
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="space-y-3"
      >
        <LayoutSection as="div" className="flex items-center gap-4 px-5 py-3">
          <AppIcon icon="solar:fire-bold" size={26} />

          <div>
            <h2 className="text-sm font-bold text-(--color-bg-light)">
              Track your streak
            </h2>
            <p className="mt-0.5 text-sm leading-5 text-(--color-bg-light)">
              Your streak grows each day at midnight as long as you stay sugar-free. If you eat sugar, your streak resets.
            </p>
          </div>
        </LayoutSection>

        <LayoutSection as="div" className="flex items-center gap-4 px-5 py-3">
          <AppIcon icon="fa6-solid:check" size={18} />

          <div>
            <h2 className="text-sm font-bold text-(--color-bg-light)">
              Check in daily
            </h2>
            <p className="mt-0.5 text-sm leading-5 text-(--color-bg-light)">
              Log how you're feeling, track your progress and keep an eye on your cravings.
            </p>
          </div>
        </LayoutSection>

        <LayoutSection as="div" className="flex items-center gap-4 px-5 py-3">
          <AppIcon icon="solar:stars-bold" size={26} />

          <div>
            <h2 className="text-sm font-bold text-(--color-bg-light)">
              Earn XP as you go
            </h2>
            <p className="mt-0.5 text-sm leading-5 text-(--color-bg-light)">
              XP stands for experience points. You earn 10 XP for every completed daily check-in. Collect points and level up as you go!
            </p>
          </div>
        </LayoutSection>
      </motion.div>

      <div className="flex justify-end pt-3">
        <Button type="button" variant="primary" onClick={onContinue}>
          LET&apos;S GO
        </Button>
      </div>
    </div>
  );
}

export default StartIntro;