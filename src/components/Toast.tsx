import { useEffect } from "react";
import { Icon } from "@iconify/react";
import { AnimatePresence, motion } from "motion/react";

interface ToastProps {
	open: boolean;
	message: string;
	icon?: string;
	duration?: number;
	onClose: () => void;
}

function Toast({
	open,
	message,
	icon = "solar:check-circle-bold",
	duration = 2500,
	onClose,
}: ToastProps) {
	useEffect(() => {
		if (!open) return;
		const timer = window.setTimeout(onClose, duration);
		return () => window.clearTimeout(timer);
	}, [open, duration, onClose]);

	return (
		<div
			aria-live="polite"
			className="pointer-events-none fixed inset-x-0 top-5 z-50 flex justify-center px-4"
		>
			<AnimatePresence>
				{open && (
					<motion.div
						role="status"
						initial={{ opacity: 0, y: -16 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -12 }}
						transition={{ duration: 0.2 }}
						className="inline-flex items-center gap-2 rounded-full border-2 border-b-4 border-[#032E23] bg-[#F8E7C9] px-4 py-2 text-sm font-extrabold text-[#064E3B] shadow-[inset_0_2px_0_rgba(255,255,255,0.85),0_6px_16px_rgba(3,46,35,0.25)]"
					>
						<Icon icon={icon} width={18} height={18} aria-hidden="true" />
						<span>{message}</span>
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
}

export default Toast;