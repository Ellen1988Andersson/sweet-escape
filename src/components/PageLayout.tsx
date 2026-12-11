import type { ReactNode } from "react";

import {
  badgeStyles,
  surfaceStyles,
  type BadgeVariant,
  type SurfaceVariant,
} from "../constants/componentStyles";

interface PageLayoutProps {
  title: ReactNode;
  subtitle?: string;
  children?: ReactNode;
}

interface LayoutSectionProps {
  label?: string;
  variant?: SurfaceVariant;
  badgeVariant?: BadgeVariant;
  className?: string;
  children?: ReactNode;
}

export function LayoutSection({
  label,
  variant = "emeraldInk",
  badgeVariant = "champagne",
  className = "",
  children,
}: LayoutSectionProps) {
  return (
    <section
      aria-label={label}
      className={`rounded-3xl p-6 ${surfaceStyles[variant]} ${className}`}
    >
      {label && (
        <span
          className={`mb-4 inline-flex items-center rounded-full px-4 py-1 text-xs font-black uppercase tracking-wider ${badgeStyles[badgeVariant]}`}
        >
          {label}
        </span>
      )}
      {children}
    </section>
  );
}

function PageLayout({ title, subtitle, children }: PageLayoutProps) {
  return (
    <div className="mx-auto w-full max-w-md md:max-w-2xl">
      <header className="mb-7">
        <h1 className="text-3xl font-black tracking-tight text-[#064E3B] [text-shadow:0_2px_0_rgba(255,255,255,0.85)]">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-2 text-sm font-medium text-[#5A6660]">
            {subtitle}
          </p>
        )}
      </header>

      {children && <div className="space-y-5">{children}</div>}
    </div>
  );
}

export default PageLayout;