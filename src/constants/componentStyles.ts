export type SurfaceVariant = "emeraldInk" | "violet";

export type BadgeVariant = "champagne" | "dragonfruit";

const baseSurface =
	"bg-linear-to-b from-(--color-bg-dark) to-(--color-bg-dark) text-(--color-text-light) border-2 border-b-[5px] border-(--color-border-dark) shadow-[inset_0_2px_0_rgba(255,255,255,0.18),0_6px_14px_var(--color-shadow)]";

const baseBadge =
	"bg-linear-to-b from-(--color-bg-light) to-(--color-bg-light) text-(--color-text-dark) border-2 border-b-[3px] border-(--color-border-dark) shadow-[inset_0_2px_0_rgba(255,255,255,0.45)]";

export const surfaceStyles: Record<SurfaceVariant, string> = {
	emeraldInk: baseSurface,
	violet: baseSurface,
};

export const badgeStyles: Record<BadgeVariant, string> = {
	champagne: baseBadge,
	dragonfruit: baseBadge,
};