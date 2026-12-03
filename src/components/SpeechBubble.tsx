import type { ReactNode } from "react";

type BubbleVariant =
  | "amber"
  | "green"
  | "white"
  | "sand"
  | "teal"
  | "dark"
  | "peach";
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
  amber: {
    bubble:
      "border-[#9E4E0D] bg-linear-to-b from-[#FFE066] via-[#F9B14A] to-[#E68627] shadow-[inset_0_3px_0_rgba(255,255,255,0.65),inset_0_-2px_0_rgba(158,78,13,0.35),0_6px_14px_rgba(158,78,13,0.22)]",
    text: "text-[#1E3D34] font-semibold [text-shadow:0_1px_0_rgba(255,255,255,0.45)]",
    tailBorder: "#9E4E0D",
    tailFill: "#F9B14A",
  },
  green: {
    bubble:
      "border-[#115E02] bg-linear-to-b from-[#6EF21D] via-[#34C712] to-[#1FA306] shadow-[inset_0_3px_0_rgba(255,255,255,0.6),inset_0_-2px_0_rgba(17,94,2,0.35),0_6px_14px_rgba(17,94,2,0.24)]",
    text: "text-white font-bold [text-shadow:0_1.5px_0_#115E02,-1px_-1px_0_#115E02,1px_-1px_0_#115E02,-1px_1px_0_#115E02,1px_1px_0_#115E02]",
    tailBorder: "#115E02",
    tailFill: "#34C712",
  },
  white: {
    bubble:
      "border-[#D3CFC2] bg-linear-to-b from-white to-[#F7F6F0] shadow-[inset_0_2px_0_rgba(255,255,255,0.9),0_6px_14px_rgba(36,72,61,0.08)]",
    text: "text-[#24483D] font-semibold",
    tailBorder: "#D3CFC2",
    tailFill: "#FCFBF8",
  },
  sand: {
    bubble:
      "border-[#BFB299] bg-linear-to-b from-[#F4EFE4] to-[#E2D9C6] shadow-[inset_0_2px_0_rgba(255,255,255,0.8),0_6px_14px_rgba(110,96,72,0.12)]",
    text: "text-[#24483D] font-semibold",
    tailBorder: "#BFB299",
    tailFill: "#ECE4D3",
  },
  teal: {
    bubble:
      "border-[#96BCA6] bg-linear-to-b from-[#E7F3EB] to-[#CDE3D5] shadow-[inset_0_2px_0_rgba(255,255,255,0.75),0_6px_14px_rgba(36,72,61,0.1)]",
    text: "text-[#24483D] font-semibold",
    tailBorder: "#96BCA6",
    tailFill: "#DAEBE0",
  },
  dark: {
    bubble:
      "border-[#132922] bg-linear-to-b from-[#2E5B4D] to-[#1E3D34] shadow-[inset_0_2px_0_rgba(255,255,255,0.22),0_6px_14px_rgba(19,41,34,0.22)]",
    text: "text-white font-semibold",
    tailBorder: "#132922",
    tailFill: "#264C40",
  },
  peach: {
    bubble:
      "border-[#D99B72] bg-linear-to-b from-[#FFF1E6] to-[#FCE2CE] shadow-[inset_0_2px_0_rgba(255,255,255,0.8),0_6px_14px_rgba(158,78,13,0.1)]",
    text: "text-[#24483D] font-semibold",
    tailBorder: "#D99B72",
    tailFill: "#FDE9DA",
  },
};

function SpeechBubble({
  children,
  variant = "amber",
  tail = "left",
  className = "",
}: SpeechBubbleProps) {
  const styles = variantStyles[variant];

  return (
    <div
      className={`relative min-w-0 rounded-3xl border-2 px-4 py-3.5 ${styles.bubble} ${className}`}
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
            className="absolute -bottom-2.5 left-6 h-0 w-0 border-x-[7px] border-t-10 border-x-transparent"
          />
          <span
            aria-hidden="true"
            style={{ borderTopColor: styles.tailFill }}
            className="absolute -bottom-2 left-6 h-0 w-0 border-x-[6px] border-t-[9px] border-x-transparent"
          />
        </>
      )}

      {tail === "top" && (
        <>
          <span
            aria-hidden="true"
            style={{ borderBottomColor: styles.tailBorder }}
            className="absolute -top-2.5 left-6 h-0 w-0 border-x-[7px] border-b-10 border-x-transparent"
          />
          <span
            aria-hidden="true"
            style={{ borderBottomColor: styles.tailFill }}
            className="absolute -top-2 left-6 h-0 w-0 border-x-[6px] border-b-[9px] border-x-transparent"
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