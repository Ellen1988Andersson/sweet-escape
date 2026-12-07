import type { ReactNode } from "react";

export type SurfaceVariant =
	| "white"
	| "dark"
	| "teal"
	| "sand"
	| "terracotta"
	| "butter";

export type BadgeVariant =
	| "butter"
	| "teal"
	| "amber"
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
	badgeVariant = "butter",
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
			"bg-linear-to-b from-[#F0EDE2] to-[#E3DFCF] text-[#3F5147] border-2 border-b-[5px] border-[#C7C4B2] shadow-[inset_0_2px_0_rgba(255,255,255,0.8),0_6px_14px_rgba(36,72,61,0.08)]",
		terracotta:
			"bg-linear-to-b from-[#F9D1A8] to-[#F4B77F] text-[#704522] border-2 border-b-[5px] border-[#D99A60] shadow-[inset_0_2px_0_rgba(255,255,255,0.8),0_6px_14px_rgba(112,69,34,0.1)]",
		butter:
			"bg-linear-to-b from-[#FBF5E3] to-[#F2E6C5] text-[#514B35] border-2 border-b-[5px] border-[#DCCFA9] shadow-[inset_0_2px_0_rgba(255,255,255,0.85),0_6px_14px_rgba(81,75,53,0.08)]",
	};

	const badgeStyles: Record<BadgeVariant, string> = {
		butter:
			"bg-linear-to-b from-[#FBF5E3] to-[#F2E6C5] text-[#514B35] border-2 border-b-[3px] border-[#DCCFA9] shadow-[inset_0_2px_0_rgba(255,255,255,0.85)] [text-shadow:0_1px_0_rgba(255,255,255,0.6)]",
		teal:
			"bg-linear-to-b from-[#EBF5EE] to-[#C6E0CF] text-[#1E3D34] border-2 border-b-[3px] border-[#8FB8A0] shadow-[inset_0_2px_0_rgba(255,255,255,0.7)] [text-shadow:0_1px_0_rgba(255,255,255,0.7)]",
		amber:
			"bg-linear-to-b from-[#FFC482] via-[#F99B45] to-[#E37B22] text-white border-2 border-b-[3px] border-[#9E4E0D] shadow-[inset_0_2px_0_rgba(255,255,255,0.65)] [text-shadow:0_1px_1px_rgba(158,78,13,0.5)]",
		dark:
			"bg-linear-to-b from-[#4B8F77] to-[#2B5949] text-white border-2 border-b-[3px] border-[#18362B] shadow-[inset_0_2px_0_rgba(255,255,255,0.35)] [text-shadow:0_1.5px_0_#18362B,-1px_-1px_0_#18362B,1px_-1px_0_#18362B,-1px_1px_0_#18362B,1px_1px_0_#18362B]",
		sand:
			"bg-linear-to-b from-[#F0EDE2] to-[#E3DFCF] text-[#465348] border-2 border-b-[3px] border-[#C7C4B2] shadow-[inset_0_2px_0_rgba(255,255,255,0.75)] [text-shadow:0_1px_0_rgba(255,255,255,0.5)]",
		terracotta:
			"bg-linear-to-b from-[#F4A261] to-[#DF813D] text-white border-2 border-b-[3px] border-[#B9682F] shadow-[inset_0_2px_0_rgba(255,255,255,0.4)] [text-shadow:0_1px_1px_rgba(112,69,34,0.45)]",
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