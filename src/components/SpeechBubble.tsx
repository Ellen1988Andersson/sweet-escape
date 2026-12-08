import type { ReactNode } from "react";

export type BubbleVariant =
	| "champagne"
	| "aquaFoam"
	| "dragonfruit"
	| "creamSoda"
	| "white";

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
			"border-[#032E23] bg-[#F8E7C9] shadow-[inset_0_2px_0_rgba(255,255,255,0.85),0_6px_14px_rgba(6,78,59,0.2)]",
		text: "text-[#064E3B] font-semibold",
		tailBorder: "#032E23",
		tailFill: "#F8E7C9",
	},
	aquaFoam: {
		bubble:
			"border-[#011D23] bg-[#8FFFE0] shadow-[inset_0_2px_0_rgba(255,255,255,0.75),0_6px_14px_rgba(3,49,58,0.2)]",
		text: "text-[#03313A] font-semibold",
		tailBorder: "#011D23",
		tailFill: "#8FFFE0",
	},
	dragonfruit: {
		bubble:
			"border-[#130922] bg-[#FF4696] shadow-[inset_0_2px_0_rgba(255,255,255,0.4),0_6px_14px_rgba(30,16,51,0.24)]",
		text: "text-[#1E1033] font-semibold",
		tailBorder: "#130922",
		tailFill: "#FF4696",
	},
	creamSoda: {
		bubble:
			"border-[#15245C] bg-[#FFF0C9] shadow-[inset_0_2px_0_rgba(255,255,255,0.85),0_6px_14px_rgba(36,59,143,0.2)]",
		text: "text-[#243B8F] font-semibold",
		tailBorder: "#15245C",
		tailFill: "#FFF0C9",
	},
	white: {
		bubble:
			"border-[#D3CFC2] bg-linear-to-b from-white to-[#F7F6F0] shadow-[inset_0_2px_0_rgba(255,255,255,0.9),0_6px_14px_rgba(36,72,61,0.08)]",
		text: "text-[#24483D] font-semibold",
		tailBorder: "#D3CFC2",
		tailFill: "#FCFBF8",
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