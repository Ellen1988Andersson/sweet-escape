export const GOAL_OPTIONS = [7, 30, 60, 90, 180, 365] as const;

export type GoalOption = (typeof GOAL_OPTIONS)[number];