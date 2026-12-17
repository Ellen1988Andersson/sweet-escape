import AppIcon from "./AppIcon";

interface StatTileProps {
  icon: string;
  iconColor?: string;
  iconShadow?: string;
  overlayIcon?: string;
  value: string | number;
  label: string;
}

const StatTile: React.FC<StatTileProps> = ({
  icon,
  iconColor = "text-(--color-icon)",
  iconShadow = "drop-shadow-[0_1.5px_0_var(--color-border-dark)]",
  overlayIcon,
  value,
  label,
}) => {
  return (
    <div className="flex flex-col items-center rounded-2xl border-2 border-b-4 border-(--color-border-dark) bg-(--color-bg-light) px-3 py-4 text-center text-(--color-text-dark) shadow-(--color-shadow)">
      <div className="relative flex h-11 w-11 items-center justify-center">
        <AppIcon
          icon={icon}
          size={34}
          className={`${iconColor}! ${iconShadow}`}
        />
        {overlayIcon && (
          <AppIcon
            icon={overlayIcon}
            size={22}
            className="absolute text-(--color-bg-light)! drop-shadow-none!"
          />
        )}
      </div>

      <p className="mt-2 text-lg font-black text-(--color-text-dark)">
        {value}
      </p>

      <p className="mt-0.5 text-xs font-bold text-(--color-text-dark)">
        {label}
      </p>
    </div>
  );
};

export default StatTile;