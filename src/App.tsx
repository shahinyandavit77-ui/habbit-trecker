import { useMemo, useState } from "react";
import { AddHabitForm } from "./components/AddHabitForm";
import { HabitCard } from "./components/HabitCard";
import { Icon } from "./components/Icon";
import { WeekOverview } from "./components/WeekOverview";
import { useHabits } from "./hooks/useHabits";
import type { HabitFilter } from "./types";
import { formatLongDate, toDateKey } from "./utils/date";
import { calculateStreak } from "./utils/habits";

const filters: HabitFilter[] = [
  "All",
  "Today",
  "Health",
  "Mindfulness",
  "Learning",
  "Productivity",
  "Other",
];

export default function App() {
  const today = useMemo(() => new Date(), []);
  const todayKey = toDateKey(today);
  const { habits, addHabit, toggleHabit, deleteHabit } = useHabits();
  const [filter, setFilter] = useState<HabitFilter>("All");

  const visibleHabits = habits.filter((habit) => {
    if (filter === "All") return true;
    if (filter === "Today") return !habit.completedDates.includes(todayKey);
    return habit.category === filter;
  });

  const completedToday = habits.filter((habit) =>
    habit.completedDates.includes(todayKey),
  ).length;
  const bestStreak = Math.max(
    0,
    ...habits.map((habit) => calculateStreak(habit, today)),
  );

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#main">
          <span className="brand-mark">
            <Icon name="spark" />
          </span>
          <span>Habit Flow</span>
        </a>
        <div className="date-chip">
          <Icon name="calendar" size={18} />
          {formatLongDate(today)}
        </div>
      </header>

      <main id="main">
        <section className="hero">
          <div>
            <span className="eyebrow">Your daily rhythm</span>
            <h1>Small steps.<br />Remarkable days.</h1>
            <p>
              Build consistency one intentional action at a time. Your progress
              stays private on this device.
            </p>
          </div>
          <div className="hero-stats">
            <div>
              <strong>{completedToday}</strong>
              <span>done today</span>
            </div>
            <div>
              <strong>{bestStreak}</strong>
              <span>best streak</span>
            </div>
            <div>
              <strong>{habits.length}</strong>
              <span>active habits</span>
            </div>
          </div>
        </section>

        <AddHabitForm onAdd={addHabit} />

        <div className="content-grid">
          <section className="habits-section" aria-labelledby="habits-title">
            <div className="section-heading">
              <div>
                <span className="eyebrow">Today</span>
                <h2 id="habits-title">Your habits</h2>
              </div>
              <span className="count-pill">{visibleHabits.length} habits</span>
            </div>

            <div className="filters" aria-label="Filter habits">
              {filters.map((option) => (
                <button
                  type="button"
                  key={option}
                  className={filter === option ? "active" : ""}
                  onClick={() => setFilter(option)}
                  aria-pressed={filter === option}
                >
                  {option}
                </button>
              ))}
            </div>

            <div className="habit-list">
              {visibleHabits.length > 0 ? (
                visibleHabits.map((habit) => (
                  <HabitCard
                    key={habit.id}
                    habit={habit}
                    today={today}
                    onToggle={toggleHabit}
                    onDelete={deleteHabit}
                  />
                ))
              ) : (
                <div className="empty-state">
                  <Icon name="check" size={28} />
                  <h3>{filter === "Today" ? "All caught up" : "No habits here"}</h3>
                  <p>
                    {filter === "Today"
                      ? "You have completed every habit for today."
                      : "Try another filter or create a new habit."}
                  </p>
                </div>
              )}
            </div>
          </section>

          <aside>
            <WeekOverview habits={habits} today={today} />
            <section className="quote-card">
              <Icon name="spark" size={26} />
              <blockquote>
                “Success is the product of daily habits—not once-in-a-lifetime
                transformations.”
              </blockquote>
              <cite>James Clear</cite>
            </section>
          </aside>
        </div>
      </main>
      <footer>
        <span>Habit Flow</span>
        <span>Your progress is saved on this device.</span>
      </footer>
    </div>
  );
}
