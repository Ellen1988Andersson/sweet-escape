import { Icon } from "@iconify/react";

interface StatTileProps {
	icon: string;
	iconColor?: string;
	iconShadow?: string;
	overlayIcon?: string;
	value: string | number;
	label: string;
	variant?: "white" | "cream" | "teal";
}

const StatTile: React.FC<StatTileProps> = ({
	icon,
	iconColor = "text-[#FFB35C]",
	iconShadow = "drop-shadow-[0_1.5px_0_#032E23]",
	overlayIcon,
	value,
	label,
	variant = "cream",
}) => {
	const variantStyles: Record<NonNullable<StatTileProps["variant"]>, string> = {
		white:
			"bg-linear-to-b from-white to-[#F2F3EE] border-2 border-b-4 border-[#CFD4C9] text-[#064E3B] shadow-[inset_0_2px_0_rgba(255,255,255,0.9)]",
		cream:
			"bg-linear-to-b from-[#FCFBF7] to-[#EFECE2] border-2 border-b-4 border-[#032E23] text-[#064E3B] shadow-[inset_0_2px_0_rgba(255,255,255,0.95)]",
		teal:
			"bg-linear-to-b from-[#E7F3EB] to-[#CDE3D5] border-2 border-b-4 border-[#032E23] text-[#064E3B] shadow-[inset_0_2px_0_rgba(255,255,255,0.75)]",
	};

	return (
		<div
			className={`flex flex-col items-center rounded-2xl px-3 py-4 text-center ${variantStyles[variant]}`}
		>
			<div
				className={`relative flex h-11 w-11 items-center justify-center ${iconColor} ${iconShadow}`}
			>
				<Icon icon={icon} width={34} height={34} aria-hidden="true" />
				{overlayIcon && (
					<Icon
						icon={overlayIcon}
						width={22}
						height={22}
						className="absolute text-white"
						aria-hidden="true"
					/>
				)}
			</div>

			<p className="mt-2 text-lg font-black text-[#064E3B]">{value}</p>

			<p className="mt-0.5 text-xs font-bold text-[#5A6660]">{label}</p>
		</div>
	);
};

export default StatTile;