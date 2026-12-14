import Modal from "../Modal";
import Button from "../Button";

interface ResetProgressModalProps {
	onClose: () => void;
	onConfirm: () => void;
}

function ResetProgressModal({
	onClose,
	onConfirm,
}: ResetProgressModalProps) {
	return (
		<Modal
			onClose={onClose}
			labelledBy="reset-all-modal-title"
			className="text-center"
		>
			<img
				src="/images/grumpy.png"
				alt="Sugar looking serious"
				className="mx-auto h-20 w-20 object-contain"
			/>

			<h3
				id="reset-all-modal-title"
				className="mt-3 text-xl font-black text-(--color-badge)"
			>
				Reset all progress?
			</h3>

			<p className="mt-2 text-sm text-(--color-badge)/80">
				This permanently removes your active goal, streak records,
				check-ins, XP, and saved name from this browser.
			</p>

			<div className="mt-6 flex items-center justify-end gap-2.5">
				<Button
					type="button"
					variant="secondary"
					size="sm"
					onClick={onClose}
				>
					CANCEL
				</Button>

				<Button
					type="button"
					variant="primary"
					size="sm"
					onClick={onConfirm}
				>
					RESET ALL
				</Button>
			</div>
		</Modal>
	);
}

export default ResetProgressModal;