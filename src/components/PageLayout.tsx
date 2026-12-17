import type { ReactNode } from "react";

const surfaceStyle =
  "bg-linear-to-b from-(--color-bg-dark) to-(--color-bg-dark) text-(--color-text-light) border-2 border-b-[5px] border-(--color-border-dark) shadow-[inset_0_2px_0_rgba(255,255,255,0.18),0_6px_14px_var(--color-shadow)]";

const badgeStyle =
  "bg-linear-to-b from-(--color-bg-light) to-(--color-bg-light) text-(--color-text-dark) border-2 border-b-[3px] border-(--color-border-dark) shadow-[inset_0_2px_0_rgba(255,255,255,0.45)]";

interface PageLayoutProps {
  title: ReactNode;
  subtitle?: string;
  children?: ReactNode;
}

interface LayoutSectionProps {
  label?: string;
  as?: "section" | "div";
  className?: string;
  children?: ReactNode;
}

export function LayoutSection({
  label,
  as = "section",
  className = "",
  children,
}: LayoutSectionProps) {
  const Component = as;

  return (
    <Component
      aria-label={as === "section" ? label : undefined}
      className={`rounded-3xl p-6 ${surfaceStyle} ${className}`}
    >
      {label && (
        <span
          className={`mb-4 inline-flex items-center rounded-full px-4 py-1 text-xs font-black uppercase tracking-wider ${badgeStyle}`}
        >
          {label}
        </span>
      )}
      {children}
    </Component>
  );
}

function PageLayout({ title, subtitle, children }: PageLayoutProps) {
  return (
    <div className="mx-auto w-full max-w-md md:max-w-2xl">
      <header className="mb-7">
        <h1 className="text-3xl font-black tracking-tight text-(--color-heading) [text-shadow:0_2px_0_var(--color-heading-shadow)]">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-2 text-sm font-medium text-(--color-text-secondary)">
            {subtitle}
          </p>
        )}
      </header>

      {children && <div className="space-y-5">{children}</div>}
    </div>
  );
}

export default PageLayout;