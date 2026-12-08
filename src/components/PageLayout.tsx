import type { ReactNode } from "react";

export type SurfaceVariant =
	| "emeraldInk"
	| "cyberTeal"
	| "violet"
	| "blueberry";

export type BadgeVariant =
	| "champagne"
	| "aquaFoam"
	| "dragonfruit"
	| "creamSoda";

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
	const variantStyles: Record<SurfaceVariant, string> = {
		emeraldInk:
			"bg-linear-to-b from-[#064E3B] to-[#064E3B] text-white border-2 border-b-[5px] border-[#032E23] shadow-[inset_0_2px_0_rgba(255,255,255,0.2),0_6px_14px_rgba(6,78,59,0.24)]",
		cyberTeal:
			"bg-linear-to-b from-[#03313A] to-[#03313A] text-white border-2 border-b-[5px] border-[#011D23] shadow-[inset_0_2px_0_rgba(255,255,255,0.2),0_6px_14px_rgba(3,49,58,0.24)]",
		violet:
			"bg-linear-to-b from-[#1E1033] to-[#1E1033] text-white border-2 border-b-[5px] border-[#130922] shadow-[inset_0_2px_0_rgba(255,255,255,0.18),0_6px_14px_rgba(30,16,51,0.28)]",
		blueberry:
			"bg-linear-to-b from-[#243B8F] to-[#243B8F] text-white border-2 border-b-[5px] border-[#15245C] shadow-[inset_0_2px_0_rgba(255,255,255,0.22),0_6px_14px_rgba(36,59,143,0.26)]",
	};

	const badgeStyles: Record<BadgeVariant, string> = {
		champagne:
			"bg-linear-to-b from-[#F8E7C9] to-[#F8E7C9] text-[#064E3B] border-2 border-b-[3px] border-[#032E23] shadow-[inset_0_2px_0_rgba(255,255,255,0.85)]",
		aquaFoam:
			"bg-linear-to-b from-[#8FFFE0] to-[#8FFFE0] text-[#03313A] border-2 border-b-[3px] border-[#011D23] shadow-[inset_0_2px_0_rgba(255,255,255,0.75)]",
		dragonfruit:
			"bg-linear-to-b from-[#FF4696] to-[#FF4696] text-[#1E1033] border-2 border-b-[3px] border-[#130922] shadow-[inset_0_2px_0_rgba(255,255,255,0.4)]",
		creamSoda:
			"bg-linear-to-b from-[#FFF0C9] to-[#FFF0C9] text-[#243B8F] border-2 border-b-[3px] border-[#15245C] shadow-[inset_0_2px_0_rgba(255,255,255,0.85)]",
	};

	return (
		<section
			aria-label={label}
			className={`rounded-3xl p-6 ${variantStyles[variant]} ${className}`}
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
				<h1 className="text-3xl font-black tracking-tight text-[#24483D] [text-shadow:0_2px_0_rgba(255,255,255,0.85)]">
					{title}
				</h1>
				{subtitle && (
					<p className="mt-2 text-sm font-medium text-[#5A6660]">{subtitle}</p>
				)}
			</header>

			{children && <div className="space-y-5">{children}</div>}
		</div>
	);
}

export default PageLayout;