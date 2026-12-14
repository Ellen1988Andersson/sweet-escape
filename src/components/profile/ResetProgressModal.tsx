import Card from "../Card";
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
		<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
			<Card
				variant="emeraldInk"
				className="w-full max-w-sm text-center text-white shadow-[inset_0_2px_0_rgba(255,255,255,0.2),0_16px_32px_rgba(3,46,35,0.45)]"
			>
				<img
					src="/images/grumpy.png"
					alt="Sugar looking serious"
					className="mx-auto h-20 w-20 object-contain"
				/>

				<h3
					id="reset-all-modal-title"
					className="mt-3 text-xl font-black text-white"
				>
					Reset all progress?
				</h3>

				<p className="mt-2 text-sm text-white/80">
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
			</Card>
		</div>
	);
}

export default ResetProgressModal;