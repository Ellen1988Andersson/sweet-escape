import { Icon } from "@iconify/react";

interface AppIconProps {
  icon: string;
  size?: number;
  className?: string;
  strongShadow?: boolean;
}

export function AppIcon({
  icon,
  size = 28,
  className = "",
  strongShadow = false,
}: AppIconProps) {
  const shadowClass = strongShadow
    ? "drop-shadow-[0_2px_0_var(--color-border-dark)]"
    : "drop-shadow-[0_1.5px_0_var(--color-border-dark)]";

  return (
    <Icon
      icon={icon}
      width={size}
      height={size}
      className={`shrink-0 text-[#FFB35C] ${shadowClass} ${className}`}
      aria-hidden="true"
    />
  );
}

export default AppIcon;