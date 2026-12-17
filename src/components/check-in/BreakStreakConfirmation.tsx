import Modal from "../Modal";
import Button from "../Button";
import SpeechBubble from "../SpeechBubble";

interface BreakStreakConfirmationProps {
  onCancel: () => void;
  onConfirm: () => void;
}

function BreakStreakConfirmation({
  onCancel,
  onConfirm,
}: BreakStreakConfirmationProps) {
  return (
    <Modal
      onClose={onCancel}
      labelledBy="break-streak-modal-title"
      className="text-center shadow-[inset_0_2px_0_var(--color-bg-light),0_16px_32px_var(--color-shadow)]"
    >
      <h3
        id="break-streak-modal-title"
        className="text-xl font-black text-(--color-bg-light)"
      >
        End your current streak?
      </h3>

      <div className="mt-4 flex items-center gap-3">
        <SpeechBubble tail="right" className="text-left">
          Sugar wins a round. Not the war. Your current streak will end, but all
          your previous progress will be saved. Whenever you're ready, we'll
          start a new goal
        </SpeechBubble>

        <img
          src="/images/sad.png"
          alt="Sugar with a caring expression"
          className="h-20 w-20 shrink-0 object-contain"
        />
      </div>

      <div className="mt-6 flex items-center justify-end gap-2.5">
        <Button type="button" variant="secondary" size="sm" onClick={onCancel}>
          GO BACK
        </Button>
        <Button type="button" variant="danger" size="sm" onClick={onConfirm}>
          END STREAK
        </Button>
      </div>
    </Modal>
  );
}

export default BreakStreakConfirmation;