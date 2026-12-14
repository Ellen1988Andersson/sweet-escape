import type { ReactNode } from "react";

export type BubbleVariant = "champagne" | "dragonfruit" | "white";

type TailPosition = "left" | "right" | "bottom" | "top";

interface SpeechBubbleProps {
  children: ReactNode;
  variant?: BubbleVariant;
  tail?: TailPosition;
  className?: string;
}

const variantStyles: Record<
  BubbleVariant,
  {
    bubble: string;
    text: string;
    tailBorder: string;
    tailFill: string;
  }
> = {
  champagne: {
    bubble:
      "border-(--color-speech-bubble-border) bg-(--color-speech-bubble) shadow-[inset_0_2px_0_rgba(255,255,255,0.4),0_6px_14px_var(--color-speech-bubble-shadow)]",
    text: "text-(--color-speech-bubble-text) font-semibold",
    tailBorder: "var(--color-speech-bubble-border)",
    tailFill: "var(--color-speech-bubble)",
  },
  dragonfruit: {
    bubble:
      "border-(--color-speech-bubble-border) bg-(--color-speech-bubble) shadow-[inset_0_2px_0_rgba(255,255,255,0.4),0_6px_14px_var(--color-speech-bubble-shadow)]",
    text: "text-(--color-speech-bubble-text) font-semibold",
    tailBorder: "var(--color-speech-bubble-border)",
    tailFill: "var(--color-speech-bubble)",
  },
  white: {
    bubble:
      "border-(--color-border) bg-(--color-surface) shadow-[inset_0_2px_0_rgba(255,255,255,0.3),0_6px_14px_var(--color-shadow)]",
    text: "text-(--color-text-primary) font-semibold",
    tailBorder: "var(--color-border)",
    tailFill: "var(--color-surface)",
  },
};

function SpeechBubble({
  children,
  variant = "champagne",
  tail = "left",
  className = "",
}: SpeechBubbleProps) {
  const styles = variantStyles[variant];

  const layoutClass =
    tail === "bottom" || tail === "top"
      ? "w-full max-w-md"
      : "max-w-md flex-1";

  return (
    <div
      className={`relative min-w-0 rounded-3xl border-2 px-4 py-3.5 ${layoutClass} ${styles.bubble} ${className}`}
    >
      {tail === "left" && (
        <>
          <span
            aria-hidden="true"
            style={{ borderRightColor: styles.tailBorder }}
            className="absolute top-1/2 -left-2.5 h-0 w-0 -translate-y-1/2 border-y-[7px] border-r-10 border-y-transparent"
          />
          <span
            aria-hidden="true"
            style={{ borderRightColor: styles.tailFill }}
            className="absolute top-1/2 -left-2 h-0 w-0 -translate-y-1/2 border-y-[6px] border-r-[9px] border-y-transparent"
          />
        </>
      )}

      {tail === "right" && (
        <>
          <span
            aria-hidden="true"
            style={{ borderLeftColor: styles.tailBorder }}
            className="absolute top-1/2 -right-2.5 h-0 w-0 -translate-y-1/2 border-y-[7px] border-l-10 border-y-transparent"
          />
          <span
            aria-hidden="true"
            style={{ borderLeftColor: styles.tailFill }}
            className="absolute top-1/2 -right-2 h-0 w-0 -translate-y-1/2 border-y-[6px] border-l-[9px] border-y-transparent"
          />
        </>
      )}

      {tail === "bottom" && (
        <>
          <span
            aria-hidden="true"
            style={{ borderTopColor: styles.tailBorder }}
            className="absolute -bottom-2.5 left-1/2 h-0 w-0 -translate-x-1/2 border-x-[7px] border-t-10 border-x-transparent"
          />
          <span
            aria-hidden="true"
            style={{ borderTopColor: styles.tailFill }}
            className="absolute -bottom-2 left-1/2 h-0 w-0 -translate-x-1/2 border-x-[6px] border-t-[9px] border-x-transparent"
          />
        </>
      )}

      {tail === "top" && (
        <>
          <span
            aria-hidden="true"
            style={{ borderBottomColor: styles.tailBorder }}
            className="absolute -top-2.5 left-1/2 h-0 w-0 -translate-x-1/2 border-x-[7px] border-b-10 border-x-transparent"
          />
          <span
            aria-hidden="true"
            style={{ borderBottomColor: styles.tailFill }}
            className="absolute -top-2 left-1/2 h-0 w-0 -translate-x-1/2 border-x-[6px] border-b-[9px] border-x-transparent"
          />
        </>
      )}

      <div className={`text-sm leading-relaxed ${styles.text}`}>
        {children}
      </div>
    </div>
  );
}

export default SpeechBubble;