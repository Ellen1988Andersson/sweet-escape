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
	iconShadow = "drop-shadow-[0_1.5px_0_var(--color-primary-dark)]",
	overlayIcon,
	value,
	label,
	variant = "cream",
}) => {
	const variantStyles: Record<NonNullable<StatTileProps["variant"]>, string> = {
		white:
			"bg-linear-to-b from-white to-[#F2F3EE] border-2 border-b-4 border-[#CFD4C9] text-(--color-primary) shadow-[inset_0_2px_0_rgba(255,255,255,0.9)]",
		cream:
			"bg-linear-to-b from-(--color-badge) to-(--color-badge) border-2 border-b-4 border-(--color-primary-dark) text-(--color-badge-text) shadow-[inset_0_2px_0_rgba(255,255,255,0.45)]",
		teal:
			"bg-linear-to-b from-(--color-primary) to-(--color-primary) border-2 border-b-4 border-(--color-primary-dark) text-white shadow-[inset_0_2px_0_rgba(255,255,255,0.2)]",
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

			<p className="mt-2 text-lg font-black text-(--color-primary)">{value}</p>

			<p className="mt-0.5 text-xs font-bold text-(--color-text-secondary)">{label}</p>
		</div>
	);
};

export default StatTile;