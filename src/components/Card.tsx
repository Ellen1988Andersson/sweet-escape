import {
  badgeStyles,
  surfaceStyles,
  type BadgeVariant,
  type SurfaceVariant,
} from "../constants/componentStyles";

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
  return (
    <div className={`rounded-3xl p-6 ${surfaceStyles[variant]} ${className}`}>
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