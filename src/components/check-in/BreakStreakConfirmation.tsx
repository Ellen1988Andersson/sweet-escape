import Card from "../Card";
import Button from "../Button";

interface BreakStreakConfirmationProps {
	onCancel: () => void;
	onConfirm: () => void;
}

function BreakStreakConfirmation({
	onCancel,
	onConfirm,
}: BreakStreakConfirmationProps) {
	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
			<Card
				variant="emeraldInk"
				className="w-full max-w-sm text-center text-white shadow-[inset_0_2px_0_rgba(255,255,255,0.2),0_16px_32px_var(--color-shadow)]"
			>
				<img
					src="/images/sad.png"
					alt="Sugar with a caring expression"
					className="mx-auto h-20 w-20 object-contain"
				/>
				<h3
					id="break-streak-modal-title"
					className="mt-3 text-xl font-black text-white"
				>
					End your current streak?
				</h3>
				<p className="mt-2 text-sm text-white/80">
					Your current streak will end, but your progress will be saved.
					You can start a new goal whenever you&apos;re ready.
				</p>
				<div className="mt-6 flex items-center justify-end gap-2.5">
					<Button
						type="button"
						variant="secondary"
						size="sm"
						onClick={onCancel}
					>
						GO BACK
					</Button>
					<Button
						type="button"
						variant="primary"
						size="sm"
						onClick={onConfirm}
					>
						END STREAK
					</Button>
				</div>
			</Card>
		</div>
	);
}

export default BreakStreakConfirmation;