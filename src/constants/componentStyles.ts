export type SurfaceVariant = "emeraldInk" | "violet";

export type BadgeVariant = "champagne" | "dragonfruit";

const baseSurface =
	"bg-linear-to-b from-(--color-primary) to-(--color-primary) text-(--color-on-primary) border-2 border-b-[5px] border-(--color-primary-dark) shadow-[inset_0_2px_0_rgba(255,255,255,0.18),0_6px_14px_var(--color-shadow)]";

const baseBadge =
	"bg-linear-to-b from-(--color-badge) to-(--color-badge) text-(--color-badge-text) border-2 border-b-[3px] border-(--color-primary-dark) shadow-[inset_0_2px_0_rgba(255,255,255,0.45)]";

export const surfaceStyles: Record<SurfaceVariant, string> = {
	emeraldInk: baseSurface,
	violet: baseSurface,
};

export const badgeStyles: Record<BadgeVariant, string> = {
	champagne: baseBadge,
	dragonfruit: baseBadge,
};