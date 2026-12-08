import type { BadgeVariant, SurfaceVariant } from "./PageLayout";

interface CardProps {
	badge?: string;
	badgeVariant?: BadgeVariant;
	children: React.ReactNode;
	className?: string;
	variant?: SurfaceVariant;
}

const Card: React.FC<CardProps> = ({
	badge,
	badgeVariant = "champagne",
	children,
	className = "",
	variant = "emeraldInk",
}) => {
	const variantStyles: Record<SurfaceVariant, string> = {
		emeraldInk:
			"bg-linear-to-b from-[#064E3B] to-[#064E3B] text-white border-2 border-b-[5px] border-[#032E23] shadow-[inset_0_2px_0_rgba(255,255,255,0.2),0_6px_14px_rgba(6,78,59,0.24)]",
		cyberTeal:
			"bg-linear-to-b from-[#03313A] to-[#03313A] text-white border-2 border-b-[5px] border-[#011D23] shadow-[inset_0_2px_0_rgba(255,255,255,0.2),0_6px_14px_rgba(3,49,58,0.24)]",
		violet:
			"bg-linear-to-b from-[#1E1033] to-[#1E1033] text-white border-2 border-b-[5px] border-[#130922] shadow-[inset_0_2px_0_rgba(255,255,255,0.18),0_6px_14px_rgba(30,16,51,0.28)]",
		blueberry:
			"bg-linear-to-b from-[#243B8F] to-[#243B8F] text-white border-2 border-b-[5px] border-[#15245C] shadow-[inset_0_2px_0_rgba(255,255,255,0.22),0_6px_14px_rgba(36,59,143,0.26)]",
	};

	const badgeStyles: Record<BadgeVariant, string> = {
		champagne:
			"bg-linear-to-b from-[#F8E7C9] to-[#F8E7C9] text-[#064E3B] border-2 border-b-[3px] border-[#032E23] shadow-[inset_0_2px_0_rgba(255,255,255,0.85)]",
		aquaFoam:
			"bg-linear-to-b from-[#8FFFE0] to-[#8FFFE0] text-[#03313A] border-2 border-b-[3px] border-[#011D23] shadow-[inset_0_2px_0_rgba(255,255,255,0.75)]",
		dragonfruit:
			"bg-linear-to-b from-[#FF4696] to-[#FF4696] text-[#1E1033] border-2 border-b-[3px] border-[#130922] shadow-[inset_0_2px_0_rgba(255,255,255,0.4)]",
		creamSoda:
			"bg-linear-to-b from-[#FFF0C9] to-[#FFF0C9] text-[#243B8F] border-2 border-b-[3px] border-[#15245C] shadow-[inset_0_2px_0_rgba(255,255,255,0.85)]",
	};

	return (
		<div className={`rounded-3xl p-6 ${variantStyles[variant]} ${className}`}>
			{badge && (
				<span
					className={`mb-4 inline-flex items-center rounded-full px-4 py-1 text-xs font-black uppercase tracking-wider ${badgeStyles[badgeVariant]}`}
				>
					{badge}
				</span>
			)}
			{children}
		</div>
	);
};

export default Card;