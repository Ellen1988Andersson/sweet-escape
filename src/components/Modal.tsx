import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { AppIcon } from "./AppIcon";
import { LayoutSection } from "./PageLayout";

interface ModalProps {
  onClose: () => void;
  labelledBy?: string;
  className?: string;
  children: ReactNode;
}

function Modal({ onClose, labelledBy, className = "", children }: ModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const previouslyFocusedElement = document.activeElement as HTMLElement;

    const getFocusableElements = () => {
      return Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter(
        (element) =>
          element.getAttribute("aria-hidden") !== "true" &&
          element.offsetParent !== null,
      );
    };

    const focusableElements = getFocusableElements();
    focusableElements[0]?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const elements = getFocusableElements();

      if (elements.length === 0) {
        event.preventDefault();
        dialog?.focus();
        return;
      }

      const firstElement = elements[0];
      const lastElement = elements[elements.length - 1];
      const activeElement = document.activeElement;

      if (event.shiftKey) {
        if (
          activeElement === firstElement ||
          !dialog?.contains(activeElement)
        ) {
          event.preventDefault();
          lastElement.focus();
        }
      } else if (
        activeElement === lastElement ||
        !dialog?.contains(activeElement)
      ) {
        event.preventDefault();
        firstElement.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);

      if (previouslyFocusedElement?.isConnected) {
        previouslyFocusedElement.focus();
      }
    };
  }, [onClose]);

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelledBy}
      tabIndex={-1}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4"
    >
      <LayoutSection
        as="div"
        className={`relative w-full max-w-sm text-(--color-bg-light) shadow-[inset_0_2px_0_var(--color-bg-light),0_16px_32px_var(--color-shadow)] ${className}`.trim()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute right-3 top-3 cursor-pointer p-1 text-(--color-bg-light) transition-opacity hover:opacity-70 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-(--color-focus)"
        >
          <AppIcon
            icon="solar:close-linear"
            size={22}
            className="text-(--color-bg-light)! drop-shadow-none!"
          />
        </button>

        {children}
      </LayoutSection>
    </div>
  );
}

export default Modal;