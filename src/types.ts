export type HabitCategory =
  | "Health"
  | "Mindfulness"
  | "Learning"
  | "Productivity"
  | "Other";

export interface Habit {
  id: string;
  name: string;
  category: HabitCategory;
  color: string;
  completedDates: string[];
  createdAt: string;
}

export type HabitFilter = "All" | "Today" | HabitCategory;
