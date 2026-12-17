export interface Milestone {
  days: number;
  label: string;
}

export const MILESTONES: Milestone[] = [
  { days: 7, label: "One week" },
  { days: 14, label: "Two weeks" },
  { days: 30, label: "One month" },
  { days: 60, label: "Two months" },
  { days: 90, label: "Three months" },
  { days: 365, label: "One year" },
];