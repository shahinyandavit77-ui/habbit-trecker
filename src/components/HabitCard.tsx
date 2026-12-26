import type { Habit } from "../types";
import { calculateBestStreak, calculateStreak } from "../utils/habits";
import { Icon } from "./Icon";

interface HabitCardProps {
  habit: Habit;
  today: Date;
  onToggle: (id: string, dateKey: string) => void;
  onDelete: (id: string) => void;
}

export function HabitCard({
  habit,
  today,
  onToggle,
  onDelete,
}: HabitCardProps) {
  const todayKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  const completed = habit.completedDates.includes(todayKey);
  const streak = calculateStreak(habit, today);
  const best = calculateBestStreak(habit);

  return (
    <article className={`habit-card ${completed ? "completed" : ""}`}>
      <div className="habit-accent" style={{ background: habit.color }} />
      <div className="habit-main">
        <div className="habit-heading">
          <div>
            <span className="category">{habit.category}</span>
            <h3>{habit.name}</h3>
          </div>
          <button
            type="button"
            className="icon-button delete-button"
            onClick={() => onDelete(habit.id)}
            aria-label={`Delete ${habit.name}`}
          >
            <Icon name="trash" size={18} />
          </button>
        </div>
        <div className="habit-meta">
          <span>
            <Icon name="flame" size={16} />
            {streak} day streak
          </span>
          <span>Best: {best}</span>
        </div>
      </div>
      <button
        type="button"
        className="completion-button"
        onClick={() => onToggle(habit.id, todayKey)}
        aria-label={
          completed
            ? `Mark ${habit.name} incomplete for today`
            : `Mark ${habit.name} complete for today`
        }
        aria-pressed={completed}
      >
        <span className="check-circle">
          {completed && <Icon name="check" size={24} />}
        </span>
        <span>{completed ? "Done today" : "Mark complete"}</span>
      </button>
    </article>
  );
}
