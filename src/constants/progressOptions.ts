import type { CravingLevel, MoodLevel } from "../types/tracker";

export const MOOD_LABELS: Partial<Record<MoodLevel, string>> &
	Record<string, string> = {
	great: "Great",
	good: "Good",
	okay: "Okay",
	struggling: "Struggling",
	tough: "Tough",
};

export const MOOD_IMAGES: Record<string, string> = {
	great: "/images/excited.png",
	good: "/images/happy_waving.png",
	okay: "/images/peekaboo.png",
	struggling: "/images/sad.png",
	tough: "/images/sad.png",
};

export const CRAVING_LABELS: Partial<Record<CravingLevel, string>> &
	Record<string, string> = {
	none: "None",
	"a-little": "A little",
	"a-lot": "A lot",
	mild: "Mild",
	moderate: "Moderate",
	strong: "Strong",
};

export const CRAVING_IMAGES: Record<string, string> = {
	none: "/images/love.png",
	"a-little": "/images/peekaboo.png",
	mild: "/images/peekaboo.png",
	"a-lot": "/images/craving.png",
	moderate: "/images/craving.png",
	strong: "/images/craving.png",
};