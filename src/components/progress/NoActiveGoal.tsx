import { LayoutSection } from "../PageLayout";
import SpeechBubble from "../SpeechBubble";
import Button from "../Button";

function NoActiveGoal() {
  return (
    <LayoutSection label="No active goal">
      <div className="flex items-center gap-3">
        <img
          src="/images/happy_waving.png"
          alt="Sugar waving hello"
          className="h-24 w-24 shrink-0 object-contain sm:h-28 sm:w-28"
        />

        <SpeechBubble tail="left">
          <p className="font-extrabold">Ready to break up with sugar?</p>
          <p className="mt-1">
            Pick your challenge, own your progress and let me keep score. Trust
            me, we're going to make sugar jealous.
          </p>
        </SpeechBubble>
      </div>

      <div className="mt-6 flex justify-end">
        <Button to="/start" variant="primary">
          Let&apos;s go!
        </Button>
      </div>
    </LayoutSection>
  );
}

export default NoActiveGoal;