import { useEffect } from "react";
import type { ReactNode } from "react";
import { AppIcon } from "./AppIcon";
import Card from "./Card";

interface ModalProps {
	onClose: () => void;
	labelledBy?: string;
	className?: string;
	children: ReactNode;
}

function Modal({ onClose, labelledBy, className = "", children }: ModalProps) {
	useEffect(() => {
		function handleKeyDown(event: KeyboardEvent) {
			if (event.key === "Escape") {
				onClose();
			}
		}

		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [onClose]);

	return (
		<div
			role="dialog"
			aria-modal="true"
			aria-labelledby={labelledBy}
			onClick={(event) => {
				if (event.target === event.currentTarget) {
					onClose();
				}
			}}
			className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4"
		>
			<Card
				variant="emeraldInk"
				className={`relative w-full max-w-sm text-(--color-badge) shadow-[inset_0_2px_0_var(--color-badge),0_16px_32px_var(--color-shadow)] ${className}`.trim()}
			>
				<button
					type="button"
					onClick={onClose}
					aria-label="Close dialog"
					className="absolute right-3 top-3 p-1 text-(--color-badge) transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-focus)"
				>
					<AppIcon
						icon="solar:close-linear"
						size={22}
						className="text-(--color-badge)! drop-shadow-none!"
					/>
				</button>

				{children}
			</Card>
		</div>
	);
}

export default Modal;