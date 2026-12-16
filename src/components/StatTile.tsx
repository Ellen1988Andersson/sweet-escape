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
	iconColor = "text-(--color-icon)",
	iconShadow = "drop-shadow-[0_1.5px_0_var(--color-border-dark)]",
	overlayIcon,
	value,
	label,
	variant = "cream",
}) => {
	const variantStyles: Record<
		NonNullable<StatTileProps["variant"]>,
		{
			card: string;
			value: string;
			label: string;
		}
	> = {
		white: {
			card: "bg-(--color-bg-light) border-2 border-b-4 border-(--color-border-dark) text-(--color-text-dark) shadow-(--color-shadow)",
			value: "text-(--color-text-dark)",
			label: "text-(--color-text-dark)/80",
		},
		cream: {
			card: "bg-(--color-bg-light) border-2 border-b-4 border-(--color-border-dark) text-(--color-text-dark) shadow-(--color-shadow)",
			value: "text-(--color-text-dark)",
			label: "text-(--color-text-dark)/80",
		},
		teal: {
			card: "bg-(--color-bg-dark) border-2 border-b-4 border-(--color-border-dark) text-(--color-bg-light) shadow-(--color-shadow)",
			value: "text-(--color-bg-light)",
			label: "text-(--color-bg-light)/80",
		},
	};

	const currentStyle = variantStyles[variant];

	return (
		<div
			className={`flex flex-col items-center rounded-2xl px-3 py-4 text-center ${currentStyle.card}`}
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
						className="absolute text-(--color-bg-light)"
						aria-hidden="true"
					/>
				)}
			</div>

			<p className={`mt-2 text-lg font-black ${currentStyle.value}`}>{value}</p>

			<p className={`mt-0.5 text-xs font-bold ${currentStyle.label}`}>{label}</p>
		</div>
	);
};

export default StatTile;