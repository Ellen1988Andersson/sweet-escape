import SpeechBubble from "../SpeechBubble";
import Button from "../Button";

function ProfileNoActiveGoal() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <img
          src="/images/happy_waving.png"
          alt="Sugar waving hello"
          className="h-24 w-24 shrink-0 object-contain"
        />

        <SpeechBubble tail="left">
          <p className="font-extrabold">No active goal right now</p>
          <p className="mt-1">
            Ready when you are, troublemaker. Pick your next goal. I'll bring
            the sass, you bring the discipline.
          </p>
        </SpeechBubble>
      </div>

      <div className="flex justify-end">
        <Button to="/start" variant="primary">
          START NEW GOAL
        </Button>
      </div>
    </div>
  );
}

export default ProfileNoActiveGoal;