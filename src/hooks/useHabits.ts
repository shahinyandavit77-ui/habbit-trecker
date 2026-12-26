import { useEffect, useState } from "react";
import type { Habit } from "../types";

const STORAGE_KEY = "habit-flow-habits";

const starterHabits: Habit[] = [
  {
    id: "starter-morning",
    name: "Morning walk",
    category: "Health",
    color: "#f97316",
    completedDates: [],
    createdAt: new Date().toISOString(),
  },
  {
    id: "starter-mindful",
    name: "10 minutes of mindfulness",
    category: "Mindfulness",
    color: "#8b5cf6",
    completedDates: [],
    createdAt: new Date().toISOString(),
  },
  {
    id: "starter-read",
    name: "Read for 20 minutes",
    category: "Learning",
    color: "#2563eb",
    completedDates: [],
    createdAt: new Date().toISOString(),
  },
];

function loadHabits(): Habit[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? (JSON.parse(stored) as Habit[]) : starterHabits;
  } catch {
    return starterHabits;
  }
}

export function useHabits() {
  const [habits, setHabits] = useState<Habit[]>(loadHabits);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
    } catch {
      // The app remains usable if browser storage is unavailable.
    }
  }, [habits]);

  const addHabit = (habit: Omit<Habit, "id" | "createdAt" | "completedDates">) => {
    setHabits((current) => [
      ...current,
      {
        ...habit,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        completedDates: [],
      },
    ]);
  };

  const toggleHabit = (id: string, dateKey: string) => {
    setHabits((current) =>
      current.map((habit) =>
        habit.id === id
          ? {
              ...habit,
              completedDates: habit.completedDates.includes(dateKey)
                ? habit.completedDates.filter((date) => date !== dateKey)
                : [...habit.completedDates, dateKey],
            }
          : habit,
      ),
    );
  };

  const deleteHabit = (id: string) => {
    setHabits((current) => current.filter((habit) => habit.id !== id));
  };

  return { habits, addHabit, toggleHabit, deleteHabit };
}
