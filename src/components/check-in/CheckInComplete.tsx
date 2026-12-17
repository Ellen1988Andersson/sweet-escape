import { useEffect, useState } from "react";
import { motion } from "motion/react";

import PageLayout, { LayoutSection } from "../PageLayout";
import Button from "../Button";
import SpeechBubble from "../SpeechBubble";
import { formatDays } from "../../utils/formatPlural";

interface CheckInCompleteProps {
  wasBroken: boolean;
  wasUpdated?: boolean;
  xpEarned: number;
  displayedStreak: number;
  effectiveBestStreak: number;
  totalXp: number;
}

function CheckInComplete({
  wasBroken,
  wasUpdated = false,
  xpEarned,
  displayedStreak,
  effectiveBestStreak,
  totalXp,
}: CheckInCompleteProps) {
  const isAlreadyClaimed = xpEarned === 0;
  const shouldAnimateXp = xpEarned > 0 && !isAlreadyClaimed && !wasUpdated;

  const [animatedXp, setAnimatedXp] = useState(() =>
    shouldAnimateXp ? Math.max(0, totalXp - xpEarned) : totalXp,
  );

  const displayedXp = shouldAnimateXp ? animatedXp : totalXp;

  // Count up the total XP after the reward popup has appeared and floated up.
  useEffect(() => {
    if (!shouldAnimateXp) return;

    const startXp = Math.max(0, totalXp - xpEarned);
    const difference = totalXp - startXp;

    let countTimer: number | undefined;

    const startTimer = window.setTimeout(() => {
      let currentXp = startXp;

      countTimer = window.setInterval(
        () => {
          currentXp += 1;
          setAnimatedXp(currentXp);

          if (currentXp >= totalXp && countTimer !== undefined) {
            window.clearInterval(countTimer);
          }
        },
        Math.max(60, 900 / difference),
      );
    }, 950);

    return () => {
      window.clearTimeout(startTimer);

      if (countTimer !== undefined) {
        window.clearInterval(countTimer);
      }
    };
  }, [shouldAnimateXp, totalXp, xpEarned]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
    >
      <PageLayout
        title={wasUpdated ? "Check-In Updated!" : "Check-In Complete!"}
      >
        <LayoutSection label="Today's check-in">
          <div className="grid grid-cols-2 gap-3">
            {/* Streak card */}
            <div className="rounded-2xl border-2 border-b-4 border-(--color-border-dark) bg-(--color-bg-light) p-4 text-(--color-text-dark) shadow-(--color-shadow)">
              <p className="text-[11px] font-black uppercase tracking-wider text-(--color-text-dark)">
                {wasBroken ? "Previous streak" : "Current streak"}
              </p>
              <p className="mt-1.5 text-3xl font-black leading-none">
                {formatDays(displayedStreak)}
              </p>
              <p className="mt-1.5 text-xs font-semibold text-(--color-text-dark)">
                Best streak: {formatDays(effectiveBestStreak)}
              </p>
            </div>

            {/* XP reward card */}
            <div className="relative rounded-2xl border-2 border-b-4 border-(--color-border-dark) bg-(--color-bg-light) p-4 text-(--color-text-dark) shadow-(--color-shadow)">
              <p className="text-[11px] font-black uppercase tracking-wider text-(--color-text-dark)">
                Total XP
              </p>

              {shouldAnimateXp && (
                <motion.div
                  initial={{
                    opacity: 0,
                    y: 24,
                    scale: 0.7,
                  }}
                  animate={{
                    opacity: [0, 1, 1, 0],
                    y: [24, 6, -14, -32],
                    scale: [0.7, 1.15, 1, 0.3],
                  }}
                  transition={{
                    delay: 0.35,
                    duration: 1.2,
                    times: [0, 0.2, 0.65, 1],
                    ease: "easeInOut",
                  }}
                  style={{
                    WebkitTextStroke: "3px var(--color-border-dark)",
                    paintOrder: "stroke fill",
                    textShadow: "0 2px 0 var(--color-border-dark)",
                  }}
                  className="pointer-events-none absolute left-1/2 top-12 z-10 -translate-x-1/2 whitespace-nowrap text-xl font-black text-(--color-icon)"
                >
                  +{xpEarned} XP
                  <motion.span
                    animate={{ rotate: [0, -12, 12, 0] }}
                    transition={{ delay: 0.35, duration: 0.6 }}
                    className="ml-1 inline-block"
                  >
                    ✦
                  </motion.span>
                </motion.div>
              )}

              <p
                className="mt-1.5 text-3xl font-black leading-none tabular-nums"
                aria-live="polite"
                aria-atomic="true"
              >
                {displayedXp} XP
              </p>
              <p className="mt-1.5 text-xs font-semibold text-(--color-text-dark)">
                {isAlreadyClaimed
                  ? "Today's +10 XP already added"
                  : wasUpdated
                    ? "Your check-in has been updated"
                    : `+${xpEarned} XP earned today`}
              </p>
            </div>
          </div>

          {/* Sugar celebration */}
          <div className="mt-6 flex flex-col items-center text-center">
            <SpeechBubble tail="bottom" className="w-full max-w-md text-center">
              <p className="font-extrabold">
                {wasBroken
                  ? "Well, that happened. Shake it off!"
                  : wasUpdated
                    ? "Plot twist! We've got an update."
                    : "BOOM! Another day, another win!"}
              </p>
              <p className="mt-1">
                {wasBroken
                  ? "One slip doesn't make you a quitter. No drama, no guilt. Get back up, pick your next goal and show sugar it hasn't won!"
                  : wasUpdated
                    ? "Your check-in is officially updated. Crisis? Nope. Just keeping things real. Now let's get back to business!"
                    : "You showed up, kept your promise and gave sugar the cold shoulder. That's what I call main character energy. Keep stacking those wins!"}
              </p>
            </SpeechBubble>

            <motion.img
              src={wasBroken ? "/images/sad.png" : "/images/celebrating.png"}
              alt={wasBroken ? "Sugar comforting you" : "Sugar celebrating"}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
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

export default CheckInComplete;