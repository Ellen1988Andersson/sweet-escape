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
  heading?: ReactNode;
  description?: ReactNode;
  as?: "section" | "div";
  className?: string;
  children?: ReactNode;
}

export function LayoutSection({
  label,
  heading,
  description,
  as = "section",
  className = "",
  children,
}: LayoutSectionProps) {
  const Component = as;

  return (
    <Component
      aria-label={as === "section" ? label : undefined}
      className={`rounded-3xl p-5 sm:p-6 ${surfaceStyle} ${className}`}
    >
      {(label || heading || description) && (
        <div className="mb-4">
          {label && (
            <span
              className={`flex w-fit items-center rounded-full px-4 py-1 text-xs font-black uppercase tracking-wider ${badgeStyle}`}
            >
              {label}
            </span>
          )}

          {(heading || description) && (
            <div className={label ? "mt-4" : ""}>
              {heading && (
                <h2 className="text-lg font-black text-(--color-bg-light)">
                  {heading}
                </h2>
              )}

              {description && (
                <p
                  className={`${heading ? "mt-1.5" : ""} text-sm leading-6 text-(--color-bg-light)`}
                >
                  {description}
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {children}
    </Component>
  );
}

function PageLayout({ title, subtitle, children }: PageLayoutProps) {
  return (
    <div className="mx-auto w-full max-w-md md:max-w-2xl">
      <header className="mb-5">
        <h1 className="text-3xl font-black tracking-tight text-(--color-heading) [text-shadow:0_2px_0_var(--color-heading-shadow)]">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-2 text-sm font-medium text-(--color-text-secondary)">
            {subtitle}
          </p>
        )}
      </header>

      {children && <div className="space-y-4">{children}</div>}
    </div>
  );
}

export default PageLayout;