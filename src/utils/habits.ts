import type { Habit } from "../types";
import { addDays, toDateKey } from "./date";

export function calculateStreak(habit: Habit, today: Date): number {
  const completed = new Set(habit.completedDates);
  let cursor = today;
  let streak = 0;

  if (!completed.has(toDateKey(cursor))) {
    cursor = addDays(cursor, -1);
  }

  while (completed.has(toDateKey(cursor))) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }

  return streak;
}

export function calculateBestStreak(habit: Habit): number {
  const dates = [...new Set(habit.completedDates)].sort();
  let best = 0;
  let current = 0;
  let previous: Date | null = null;

  dates.forEach((dateKey) => {
    const [year, month, day] = dateKey.split("-").map(Number);
    const date = new Date(year, month - 1, day);
    if (previous && toDateKey(addDays(previous, 1)) === dateKey) {
      current += 1;
    } else {
      current = 1;
    }
    best = Math.max(best, current);
    previous = date;
  });

  return best;
}

export function getCompletionRate(habit: Habit, today: Date): number {
  const created = new Date(habit.createdAt);
  const elapsed = Math.max(
    1,
    Math.floor((today.getTime() - created.getTime()) / 86_400_000) + 1,
  );
  return Math.round((habit.completedDates.length / elapsed) * 100);
}
