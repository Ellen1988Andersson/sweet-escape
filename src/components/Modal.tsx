import { useEffect } from "react";
import type { ReactNode } from "react";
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
				className={`w-full max-w-sm text-(--color-badge) shadow-[inset_0_2px_0_var(--color-badge),0_16px_32px_var(--color-shadow)] ${className}`.trim()}
			>
				{children}
			</Card>
		</div>
	);
}

export default Modal;