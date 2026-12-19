import Button from "../components/Button";
import PageLayout, { LayoutSection } from "../components/PageLayout";
import SpeechBubble from "../components/SpeechBubble";
import StatTile from "../components/StatTile";
import SugarSOS from "../components/SugarSOS";
import { useProgress } from "../hooks/useProgress";
import { toLocalDateKey } from "../utils/date";

const Home: React.FC = () => {
  const { progress, hasCheckedInToday, currentStreakDays, todaysCheckIn } =
    useProgress();

  const activeGoal = progress.activeGoal;
  const hasActiveGoal = activeGoal !== null;
  const hasAnyGoal = hasActiveGoal || progress.pastGoals.length > 0;
  const trimmedName = (progress.profileName ?? "").trim();

  const pageTitle = trimmedName
    ? `${trimmedName}'s Sweet Escape`
    : "Sweet Escape";

  const hasStartedNewGoalToday =
    activeGoal !== null &&
    todaysCheckIn !== null &&
    !todaysCheckIn.stayedSugarFree &&
    todaysCheckIn.goalId !== activeGoal.id &&
    toLocalDateKey(new Date(activeGoal.startDate)) === todaysCheckIn.date;

  const coachContent = !hasAnyGoal
    ? {
        image: "/images/sugar-coach.webp",
        alt: "Sugar, your Sweet Escape cat coach",
        heading: "Hi, I'm Sugar!",
        body: "I'm here for the wins, the cravings and the tough days. We'll crush those sugar urges and celebrate every victory! Once you start your goal, you'll find my Panic Button right here on the Home page. Hit it whenever cravings strike, and I'll help you fight them off. Let's go!",
      }
    : !hasActiveGoal
      ? {
          image: "/images/happy_waving.png",
          alt: "Sugar welcoming you back",
          heading: "Ready for another round?",
          body: "Back for more, troublemaker? Pick a new goal and let's show those cravings who's boss!",
        }
      : !hasCheckedInToday
        ? {
            image: "/images/determined.png",
            alt: "Sugar cheering you on",
            heading: "Hey! Don't ghost your goals!",
            body: "Sugar won't beat itself. Log today's check-in, claim your +10 XP and show those cravings who's boss!",
          }
        : {
            image: "/images/celebrating.png",
            alt: "Sugar celebrating your progress",
            heading: "Look at you, making moves!",
            body: "Check-in done, promise kept! Now go enjoy your sugar-free day. And if cravings come knocking, you know where to find me!",
          };

  return (
    <PageLayout title={pageTitle}>
      {/* Section 1: Daily check-in / Start CTA */}
      <LayoutSection
        label={hasActiveGoal ? "Daily check-in" : "Your fresh start"}
        heading={
          !hasActiveGoal
            ? "Ready to begin?"
            : !hasCheckedInToday
              ? "How did today go?"
              : "Today's check-in is complete!"
        }
        description={
          !hasActiveGoal
            ? "Choose a sugar-free goal to start tracking your progress and earning XP."
            : !hasCheckedInToday
              ? "Log your mood and cravings for today to earn +10 XP and keep your momentum going."
              : "Need to adjust something? You can update today's check-in anytime before midnight."
        }
      >
        {hasStartedNewGoalToday && (
          <div className="mb-4 flex items-center gap-3">
            <img
              src="/images/confident.png"
              alt="Sugar looking confident"
              className="h-24 w-24 shrink-0 object-contain"
            />

            <SpeechBubble tail="left" className="max-w-md flex-1">
              <p className="font-extrabold">
                Well, well... you said you had sugar today!
              </p>
              <p className="mt-1">
                I'll let it slide this time. But now that you've started a new
                goal, let's make it count. No more sneaky sugar, troublemaker!
              </p>
            </SpeechBubble>
          </div>
        )}

        <div className="flex justify-end">
          {!hasActiveGoal ? (
            <Button to="/start" variant="primary">
              START
            </Button>
          ) : !hasCheckedInToday ? (
            <Button to="/check-in" variant="primary">
              CHECK-IN
            </Button>
          ) : (
            <Button to="/check-in?edit=true" variant="primary">
              UPDATE CHECK-IN
            </Button>
          )}
        </div>
      </LayoutSection>

      {/* Section 2: Today's progress */}
      {hasActiveGoal && (
        <LayoutSection label="Today's progress">
          <div className="grid grid-cols-3 gap-3">
            <StatTile
              icon={
                hasCheckedInToday
                  ? "fa6-solid:check"
                  : "solar:clock-circle-bold"
              }
              value={hasCheckedInToday ? "Done" : "Pending"}
              label="Check-in"
            />
            <StatTile
              icon="solar:fire-bold"
              value={currentStreakDays}
              label="Streak days"
            />
            <StatTile
              icon="solar:stars-bold"
              value={progress.totalXp}
              label="Total XP"
            />
          </div>
        </LayoutSection>
      )}

      {/* Section 3: Sugar Coach */}
      <LayoutSection label="Your little coach">
        <div className="flex items-center gap-3">
          <img
            src={coachContent.image}
            alt={coachContent.alt}
            className="h-24 w-24 shrink-0 object-contain sm:h-32 sm:w-32"
          />

          <SpeechBubble tail="left" className="max-w-md flex-1">
            <p className="font-extrabold">{coachContent.heading}</p>
            <p className="mt-1">{coachContent.body}</p>
          </SpeechBubble>
        </div>

        {hasActiveGoal && (
          <div className="mt-4 flex justify-end">
            <SugarSOS />
          </div>
        )}
      </LayoutSection>
    </PageLayout>
  );
};

export default Home;