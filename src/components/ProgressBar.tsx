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
			? "bg-white/20"
			: "bg-[#24483D]/15";

	const fillStyles =
		variant === "dark" ? "bg-[#3FA37C]" : "bg-[#24483D]";

	const labelStyles =
		variant === "dark" ? "text-white" : "text-[#24483D]";

	const sublabelStyles =
		variant === "dark" ? "text-white/75" : "text-[#24483D]/75";

	const heightStyles = size === "sm" ? "h-2.5" : "h-3.5";

	return (
		<div className={`w-full ${className}`}>
			<div className="mb-2 flex items-baseline justify-between gap-2">
				<span className={`text-sm font-semibold ${labelStyles}`}>
					{label}
				</span>

				<div
					className={`flex items-center gap-2 text-xs font-medium ${sublabelStyles}`}
				>
					{sublabel && <span>{sublabel}</span>}
					{showPercentage && (
						<span className={`font-bold ${labelStyles}`}>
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
				className={`w-full overflow-hidden rounded-full ${heightStyles} ${trackStyles}`}
			>
				<div
					className={`h-full rounded-full transition-all duration-500 ease-out ${fillStyles}`}
					style={{ width: `${clampedPercentage}%` }}
				/>
			</div>
		</div>
	);
};

export default ProgressBar;