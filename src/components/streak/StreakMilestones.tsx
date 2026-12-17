import { LayoutSection } from "../PageLayout";
import AppIcon from "../AppIcon";
import { MILESTONES } from "../../constants/streakOptions";

interface StreakMilestonesProps {
  effectiveBestStreak: number;
}

function StreakMilestones({ effectiveBestStreak }: StreakMilestonesProps) {
  return (
    <LayoutSection label="Your milestones">
      <h2 className="text-lg font-black text-(--color-bg-light)">
        Streak milestones
      </h2>

      <div className="mt-4 grid grid-cols-3 gap-3">
        {MILESTONES.map((milestone) => {
          const unlocked = effectiveBestStreak >= milestone.days;

          return (
            <div
              key={milestone.days}
              className={`flex h-full flex-col items-center justify-between rounded-2xl border-2 border-b-4 px-3 py-4 text-center transition-all ${
                unlocked
                  ? "border-(--color-border-dark) bg-(--color-bg-light) text-(--color-text-dark) shadow-(--color-shadow)"
                  : "border-(--color-bg-light)/40 bg-(--color-bg-muted) text-(--color-bg-light) opacity-50"
              }`}
            >
              <AppIcon
                icon={
                  unlocked
                    ? "solar:medal-ribbons-star-bold"
                    : "solar:lock-keyhole-minimalistic-bold"
                }
                size={30}
                className={
                  unlocked ? "text-(--color-icon)!" : "text-(--color-bg-light)!"
                }
                strongShadow={unlocked}
              />

              <div className="mt-2">
                <p className="text-lg font-black leading-none">
                  {milestone.days}d
                </p>
                <p
                  className={`mt-1 text-xs font-bold ${
                    unlocked
                      ? "text-(--color-text-dark)"
                      : "text-(--color-bg-light)"
                  }`}
                >
                  {milestone.label}
                </p>
              </div>

              <div className="mt-2.5 flex min-h-5 items-center justify-center">
                {unlocked ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-(--color-bg-dark) px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-(--color-bg-light)">
                    <AppIcon
                      icon="fa6-solid:check"
                      size={11}
                      className="text-(--color-accent)! drop-shadow-none!"
                    />
                    Unlocked
                  </span>
                ) : (
                  <span className="text-[10px] font-bold uppercase tracking-wider text-(--color-bg-light)">
                    Locked
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </LayoutSection>
  );
}

export default StreakMilestones;