interface ProgressBarProps {
  label: string;
  sublabel?: string;
  percentage: number;
  showPercentage?: boolean;
  size?: "sm" | "md";
  className?: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({
  label,
  sublabel,
  percentage,
  showPercentage = true,
  size = "md",
  className = "",
}) => {
  // Clamp safely between 0 and 100
  const clampedPercentage = Math.min(100, Math.max(0, Math.round(percentage)));

  const trackStyles =
    "bg-(--color-bg-muted) border-2 border-(--color-border-dark) shadow-[inset_0_2px_4px_var(--color-shadow)]";

  const fillStyles =
    "bg-linear-to-b from-(--color-accent) via-(--color-accent-hover) to-(--color-accent-dark) shadow-(--color-shadow)";

  const labelStyles = "text-(--color-bg-light)";

  const sublabelStyles = "text-(--color-bg-light)";

  const heightStyles = size === "sm" ? "h-3.5" : "h-4.5";

  return (
    <div className={`w-full ${className}`}>
      <div className="mb-2 flex items-baseline justify-between gap-2">
        <span className={`text-sm font-extrabold ${labelStyles}`}>{label}</span>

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