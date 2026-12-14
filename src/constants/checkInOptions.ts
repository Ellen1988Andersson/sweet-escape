import type { CravingLevel, MoodLevel } from "../types/tracker";

export type TrackStatusChoice = "on-track" | "a-little" | "not-today";

export const MOOD_OPTIONS: Array<{
	value: MoodLevel;
	label: string;
	image: string;
}> = [
	{ value: "great", label: "Great", image: "/images/excited.png" },
	{ value: "good", label: "Good", image: "/images/happy_waving.png" },
	{ value: "okay", label: "Okay", image: "/images/peekaboo.png" },
	{ value: "struggling", label: "Struggling", image: "/images/sad.png" },
];

export const TRACK_OPTIONS: Array<{
	value: TrackStatusChoice;
	label: string;
	stayedSugarFree: boolean;
	image: string;
}> = [
	{
		value: "on-track",
		label: "Stayed on track",
		stayedSugarFree: true,
		image: "/images/determined.png",
	},
	{
		value: "a-little",
		label: "Had a little",
		stayedSugarFree: false,
		image: "/images/grumpy.png",
	},
	{
		value: "not-today",
		label: "Not today",
		stayedSugarFree: false,
		image: "/images/sleepy.png",
	},
];

export const CRAVING_OPTIONS: Array<{
	value: CravingLevel;
	label: string;
	image: string;
}> = [
	{ value: "none", label: "None", image: "/images/love.png" },
	{ value: "a-little", label: "A little", image: "/images/peekaboo.png" },
	{ value: "a-lot", label: "A lot", image: "/images/craving.png" },
];