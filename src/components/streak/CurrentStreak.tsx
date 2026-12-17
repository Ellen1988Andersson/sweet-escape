import { LayoutSection } from "../PageLayout";
import SpeechBubble from "../SpeechBubble";
import Button from "../Button";
import AppIcon from "../AppIcon";

interface CurrentStreakProps {
  streakLabel: string;
  hasActiveGoal: boolean;
  hasCheckedInToday: boolean;
  sugarMessage: {
    image: string;
    alt: string;
    title: string;
    body: string;
  };
}

function CurrentStreak({
  streakLabel,
  hasActiveGoal,
  hasCheckedInToday,
  sugarMessage,
}: CurrentStreakProps) {
  return (
    <LayoutSection label="Current streak">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black tracking-tight text-(--color-bg-light)">
            {streakLabel}
          </h2>
        </div>
        <AppIcon icon="solar:fire-bold" size={38} strongShadow />
      </div>

      <div className="mt-5 flex items-center gap-3 border-t-2 border-(--color-bg-light)/20 pt-4">
        <img
          src={sugarMessage.image}
          alt={sugarMessage.alt}
          className="h-20 w-20 shrink-0 object-contain"
        />
        <SpeechBubble tail="left">
          <p className="font-extrabold">{sugarMessage.title}</p>
          <p className="mt-1 text-xs font-medium leading-relaxed">
            {sugarMessage.body}
          </p>
        </SpeechBubble>
      </div>

      <div className="mt-5 flex justify-end">
        {hasActiveGoal ? (
          <Button to="/check-in" variant="primary">
            {hasCheckedInToday ? "VIEW CHECK-IN" : "DAILY CHECK-IN"}
          </Button>
        ) : (
          <Button to="/start" variant="primary">
            START NEW GOAL
          </Button>
        )}
      </div>
    </LayoutSection>
  );
}

export default CurrentStreak;