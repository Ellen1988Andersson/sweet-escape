import Modal from "../Modal";
import Button from "../Button";
import SpeechBubble from "../SpeechBubble";

interface ResetProgressModalProps {
  onClose: () => void;
  onConfirm: () => void;
}

function ResetProgressModal({ onClose, onConfirm }: ResetProgressModalProps) {
  return (
    <Modal
      onClose={onClose}
      labelledBy="reset-all-modal-title"
      className="text-center"
    >
      <h3
        id="reset-all-modal-title"
        className="text-xl font-black text-(--color-bg-light)"
      >
        Reset all progress?
      </h3>

      <div className="mt-4 flex items-center gap-3">
        <SpeechBubble tail="right" className="text-left">
          This permanently removes your active goal, streak records, check-ins,
          XP, and saved name from this browser.
        </SpeechBubble>

        <img
          src="/images/grumpy.png"
          alt="Sugar looking serious"
          className="h-20 w-20 shrink-0 object-contain"
        />
      </div>

      <div className="mt-6 flex items-center justify-end gap-2.5">
        <Button type="button" variant="secondary" size="sm" onClick={onClose}>
          CANCEL
        </Button>

        <Button type="button" variant="danger" size="sm" onClick={onConfirm}>
          RESET ALL
        </Button>
      </div>
    </Modal>
  );
}

export default ResetProgressModal;