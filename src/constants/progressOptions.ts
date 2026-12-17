import type { CravingLevel, MoodLevel } from "../types/tracker";

export const MOOD_LABELS: Record<MoodLevel, string> = {
  great: "Great",
  good: "Good",
  okay: "Okay",
  struggling: "Struggling",
};

export const MOOD_IMAGES: Record<MoodLevel, string> = {
  great: "/images/excited.png",
  good: "/images/happy_waving.png",
  okay: "/images/peekaboo.png",
  struggling: "/images/sad.png",
};

export const CRAVING_LABELS: Record<CravingLevel, string> = {
  none: "None",
  "a-little": "A little",
  "a-lot": "A lot",
};

export const CRAVING_IMAGES: Record<CravingLevel, string> = {
  none: "/images/love.png",
  "a-little": "/images/peekaboo.png",
  "a-lot": "/images/craving.png",
};