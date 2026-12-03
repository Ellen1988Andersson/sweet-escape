interface ProgressBarProps {
	label: string;
	sublabel?: string;
	percentage: number;
	showPercentage?: boolean;
	variant?: "light" | "dark";
	size?: "sm" | "md";
	className?: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({
	label,
	sublabel,
	percentage,
	showPercentage = true,
	variant = "light",
	size = "md",
	className = "",
}) => {
	// Clamp safely between 0 and 100
	const clampedPercentage = Math.min(100, Math.max(0, Math.round(percentage)));

	const trackStyles =
		variant === "dark"
			? "bg-[#132922]/80 border-2 border-[#10221C] shadow-[inset_0_2px_4px_rgba(0,0,0,0.45)]"
			: "bg-[#D5CEBE] border-2 border-[#B3A892] shadow-[inset_0_2px_4px_rgba(36,72,61,0.18)]";

	const fillStyles =
		"bg-linear-to-b from-[#6EF21D] via-[#34C712] to-[#1FA306] shadow-[inset_0_2px_0_rgba(255,255,255,0.65)]";

	const labelStyles =
		variant === "dark" ? "text-white" : "text-[#24483D]";

	const sublabelStyles =
		variant === "dark" ? "text-white/80" : "text-[#5A6660]";

	const heightStyles = size === "sm" ? "h-3.5" : "h-4.5";

	return (
		<div className={`w-full ${className}`}>
			<div className="mb-2 flex items-baseline justify-between gap-2">
				<span className={`text-sm font-extrabold ${labelStyles}`}>
					{label}
				</span>

				<div
					className={`flex items-center gap-2 text-xs font-bold ${sublabelStyles}`}
				>
					{sublabel && <span>{sublabel}</span>}
					{showPercentage && (
						<span className={`font-black ${labelStyles}`}>
							{clampedPercentage}%
						</span>
					)}
				</div>
			</div>

			<div
				role="progressbar"
				aria-label={label}
				aria-valuenow={clampedPercentage}
				aria-valuemin={0}
				aria-valuemax={100}
				className={`w-full overflow-hidden rounded-full p-0.5 ${heightStyles} ${trackStyles}`}
			>
				{clampedPercentage > 0 && (
					<div
						className={`h-full rounded-full transition-all duration-500 ease-out ${fillStyles}`}
						style={{ width: `${clampedPercentage}%` }}
					/>
				)}
			</div>
		</div>
	);
};

export default ProgressBar;