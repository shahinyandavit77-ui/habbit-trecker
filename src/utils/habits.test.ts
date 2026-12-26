import { describe, expect, it } from "vitest";
import type { Habit } from "../types";
import { calculateBestStreak, calculateStreak } from "./habits";

const habit = (dates: string[]): Habit => ({
  id: "test",
  name: "Test habit",
  category: "Health",
  color: "#f97316",
  completedDates: dates,
  createdAt: "2025-01-01T00:00:00.000Z",
});

describe("habit streak calculations", () => {
  it("counts consecutive days through today", () => {
    const result = calculateStreak(
      habit(["2025-01-01", "2025-01-02", "2025-01-03"]),
      new Date(2025, 0, 3),
    );
    expect(result).toBe(3);
  });

  it("allows a streak to continue when today is not yet complete", () => {
    const result = calculateStreak(
      habit(["2025-01-01", "2025-01-02"]),
      new Date(2025, 0, 3),
    );
    expect(result).toBe(2);
  });

  it("finds the longest completed sequence", () => {
    const result = calculateBestStreak(
      habit(["2025-01-01", "2025-01-02", "2025-01-04", "2025-01-05"]),
    );
    expect(result).toBe(2);
  });
});
