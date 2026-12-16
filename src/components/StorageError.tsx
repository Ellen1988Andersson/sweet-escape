import Modal from "./Modal";
import AppIcon from "./AppIcon";

interface StorageErrorProps {
	onDismiss: () => void;
}

function StorageError({ onDismiss }: StorageErrorProps) {
	return (
		<Modal
			onClose={onDismiss}
			labelledBy="storage-error-title"
			className="text-center"
		>
			<div className="flex items-center justify-center gap-2">
				<AppIcon
					icon="solar:danger-triangle-bold"
					size={24}
				/>
				<h2
					id="storage-error-title"
					className="text-xl font-black text-(--color-badge)"
				>
					Storage full
				</h2>
			</div>

			<p className="mt-3 text-sm leading-relaxed text-(--color-badge)">
				Try clearing some browser storage or site data, then try again.
				Be aware that clearing site data may also delete your saved
				progress.
			</p>
		</Modal>
	);
}

export default StorageError;