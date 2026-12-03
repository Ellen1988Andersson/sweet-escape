import type { ReactNode } from "react";

export type SurfaceVariant = "white" | "dark" | "teal" | "sand";
export type BadgeVariant =
	| "white"
	| "teal"
	| "amber"
	| "gold"
	| "dark"
	| "sand"
	| "terracotta";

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
	variant = "white",
	badgeVariant = "white",
	className = "",
	children,
}: LayoutSectionProps) {
	const variantStyles: Record<SurfaceVariant, string> = {
		white:
			"bg-linear-to-b from-white to-[#F7F6F0] text-[#24483D] border-2 border-b-[5px] border-[#D3CFC2] shadow-[inset_0_2px_0_rgba(255,255,255,0.9),0_6px_14px_rgba(36,72,61,0.08)]",
		dark:
			"bg-linear-to-b from-[#2E5B4D] to-[#1E3D34] text-white border-2 border-b-[5px] border-[#132922] shadow-[inset_0_2px_0_rgba(255,255,255,0.22),0_6px_14px_rgba(19,41,34,0.22)]",
		teal:
			"bg-linear-to-b from-[#E7F3EB] to-[#CDE3D5] text-[#24483D] border-2 border-b-[5px] border-[#96BCA6] shadow-[inset_0_2px_0_rgba(255,255,255,0.75),0_6px_14px_rgba(36,72,61,0.1)]",
		sand:
			"bg-linear-to-b from-[#F4EFE4] to-[#E2D9C6] text-[#24483D] border-2 border-b-[5px] border-[#BFB299] shadow-[inset_0_2px_0_rgba(255,255,255,0.8),0_6px_14px_rgba(110,96,72,0.12)]",
	};

	const badgeStyles: Record<BadgeVariant, string> = {
		white:
			"bg-linear-to-b from-white to-[#EEF1EE] text-[#1E3D34] border-2 border-b-[3px] border-[#C5CEC8] shadow-[inset_0_2px_0_rgba(255,255,255,0.9)] [text-shadow:0_1px_0_rgba(255,255,255,0.8)]",
		teal:
			"bg-linear-to-b from-[#EBF5EE] to-[#C6E0CF] text-[#1E3D34] border-2 border-b-[3px] border-[#8FB8A0] shadow-[inset_0_2px_0_rgba(255,255,255,0.7)] [text-shadow:0_1px_0_rgba(255,255,255,0.7)]",
		amber:
			"bg-linear-to-b from-[#FFC482] via-[#F99B45] to-[#E37B22] text-[#1E3D34] border-2 border-b-[3px] border-[#9E4E0D] shadow-[inset_0_2px_0_rgba(255,255,255,0.65)] [text-shadow:0_1px_0_rgba(255,255,255,0.45)]",
		gold:
			"bg-linear-to-b from-[#FFE680] via-[#F7BE45] to-[#DF961E] text-[#1E3D34] border-2 border-b-[3px] border-[#945B08] shadow-[inset_0_2px_0_rgba(255,255,255,0.7)] [text-shadow:0_1px_0_rgba(255,255,255,0.5)]",
		dark:
			"bg-linear-to-b from-[#4B8F77] to-[#2B5949] text-white border-2 border-b-[3px] border-[#18362B] shadow-[inset_0_2px_0_rgba(255,255,255,0.35)] [text-shadow:0_1.5px_0_#18362B,-1px_-1px_0_#18362B,1px_-1px_0_#18362B,-1px_1px_0_#18362B,1px_1px_0_#18362B]",
		sand:
			"bg-linear-to-b from-[#F7F3EA] to-[#DDD3BE] text-[#1E3D34] border-2 border-b-[3px] border-[#B5A78C] shadow-[inset_0_2px_0_rgba(255,255,255,0.75)] [text-shadow:0_1px_0_rgba(255,255,255,0.7)]",
		terracotta:
			"bg-linear-to-b from-[#D98468] to-[#A6553C] text-white border-2 border-b-[3px] border-[#6E3220] shadow-[inset_0_2px_0_rgba(255,255,255,0.4)] [text-shadow:0_1.5px_0_#6E3220,-1px_-1px_0_#6E3220,1px_-1px_0_#6E3220,-1px_1px_0_#6E3220,1px_1px_0_#6E3220]",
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