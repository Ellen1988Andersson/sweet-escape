import type { ReactNode } from "react";

type TailPosition = "left" | "right" | "bottom" | "top";

interface SpeechBubbleProps {
  children: ReactNode;
  tail?: TailPosition;
  className?: string;
}

const tailBorderColor = "var(--color-border-dark)";
const tailFillColor = "var(--color-bg-light)";

function SpeechBubble({
  children,
  tail = "left",
  className = "",
}: SpeechBubbleProps) {
  const layoutClass =
    tail === "bottom" || tail === "top" ? "w-full max-w-md" : "max-w-md flex-1";

  return (
    <div
      className={`relative min-w-0 rounded-3xl border-2 border-(--color-border-dark) bg-(--color-bg-light) px-4 py-3.5 shadow-(--color-bg-light-shadow) ${layoutClass} ${className}`}
    >
      {tail === "left" && (
        <>
          <span
            aria-hidden="true"
            style={{ borderRightColor: tailBorderColor }}
            className="absolute top-1/2 -left-2.5 h-0 w-0 -translate-y-1/2 border-y-[7px] border-r-10 border-y-transparent"
          />
          <span
            aria-hidden="true"
            style={{ borderRightColor: tailFillColor }}
            className="absolute top-1/2 -left-2 h-0 w-0 -translate-y-1/2 border-y-[6px] border-r-[9px] border-y-transparent"
          />
        </>
      )}

      {tail === "right" && (
        <>
          <span
            aria-hidden="true"
            style={{ borderLeftColor: tailBorderColor }}
            className="absolute top-1/2 -right-2.5 h-0 w-0 -translate-y-1/2 border-y-[7px] border-l-10 border-y-transparent"
          />
          <span
            aria-hidden="true"
            style={{ borderLeftColor: tailFillColor }}
            className="absolute top-1/2 -right-2 h-0 w-0 -translate-y-1/2 border-y-[6px] border-l-[9px] border-y-transparent"
          />
        </>
      )}

      {tail === "bottom" && (
        <>
          <span
            aria-hidden="true"
            style={{ borderTopColor: tailBorderColor }}
            className="absolute -bottom-2.5 left-1/2 h-0 w-0 -translate-x-1/2 border-x-[7px] border-t-10 border-x-transparent"
          />
          <span
            aria-hidden="true"
            style={{ borderTopColor: tailFillColor }}
            className="absolute -bottom-2 left-1/2 h-0 w-0 -translate-x-1/2 border-x-[6px] border-t-[9px] border-x-transparent"
          />
        </>
      )}

      {tail === "top" && (
        <>
          <span
            aria-hidden="true"
            style={{ borderBottomColor: tailBorderColor }}
            className="absolute -top-2.5 left-1/2 h-0 w-0 -translate-x-1/2 border-x-[7px] border-b-10 border-x-transparent"
          />
          <span
            aria-hidden="true"
            style={{ borderBottomColor: tailFillColor }}
            className="absolute -top-2 left-1/2 h-0 w-0 -translate-x-1/2 border-x-[6px] border-b-[9px] border-x-transparent"
          />
        </>
      )}

      <div className="text-sm font-semibold leading-relaxed text-(--color-text-dark)">
        {children}
      </div>
    </div>
  );
}

export default SpeechBubble;