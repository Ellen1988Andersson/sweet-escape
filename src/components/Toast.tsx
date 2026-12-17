import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import AppIcon from "./AppIcon";
import useTheme from "../hooks/useTheme";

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
  icon = "fa6-solid:check",
  duration = 4000,
  onClose,
}: ToastProps) {
  const { theme } = useTheme();

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(onClose, duration);
    return () => window.clearTimeout(timer);
  }, [open, duration, onClose]);

  const isViolet = theme === "violet";

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 top-5 z-50 flex justify-center px-4"
    >
      <AnimatePresence>
        {open && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: -14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className={`inline-flex items-center gap-2.5 rounded-2xl border-2 border-b-4 px-5 py-3 text-sm font-extrabold shadow-[inset_0_2px_0_rgba(255,255,255,0.4),0_8px_20px_rgba(0,0,0,0.25)] ${
              isViolet
                ? "border-[#130922] bg-[#FF4696] text-[#1E1033]"
                : "border-[#032E23] bg-[#064E3B] text-[#F8E7C9]"
            }`}
          >
            <AppIcon
              icon={icon}
              size={20}
              className="text-current! drop-shadow-none!"
            />
            <span>{message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Toast;