
export type SurfaceVariant = "emeraldInk" | "violet";

export type BadgeVariant = "champagne" | "dragonfruit";

export const surfaceStyles: Record<SurfaceVariant, string> = {
  emeraldInk:
    "bg-linear-to-b from-[#064E3B] to-[#064E3B] text-white border-2 border-b-[5px] border-[#032E23] shadow-[inset_0_2px_0_rgba(255,255,255,0.2),0_6px_14px_rgba(6,78,59,0.24)]",

  violet:
    "bg-linear-to-b from-[#1E1033] to-[#1E1033] text-white border-2 border-b-[5px] border-[#130922] shadow-[inset_0_2px_0_rgba(255,255,255,0.18),0_6px_14px_rgba(30,16,51,0.28)]",
};

export const badgeStyles: Record<BadgeVariant, string> = {
  champagne:
    "bg-linear-to-b from-[#F8E7C9] to-[#F8E7C9] text-[#064E3B] border-2 border-b-[3px] border-[#032E23] shadow-[inset_0_2px_0_rgba(255,255,255,0.85)]",

  dragonfruit:
    "bg-linear-to-b from-[#FF4696] to-[#FF4696] text-[#1E1033] border-2 border-b-[3px] border-[#130922] shadow-[inset_0_2px_0_rgba(255,255,255,0.4)]",
};
