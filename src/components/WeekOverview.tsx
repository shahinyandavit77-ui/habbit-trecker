import type { Habit } from "../types";
import { getWeekDates, toDateKey } from "../utils/date";

interface WeekOverviewProps {
  habits: Habit[];
  today: Date;
}

export function WeekOverview({ habits, today }: WeekOverviewProps) {
  const dates = getWeekDates(today);

  return (
    <section className="week-card" aria-labelledby="week-title">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Consistency</span>
          <h2 id="week-title">Last 7 days</h2>
        </div>
        <span className="week-total">
          {habits.reduce(
            (total, habit) =>
              total +
              dates.filter((date) =>
                habit.completedDates.includes(toDateKey(date)),
              ).length,
            0,
          )}{" "}
          check-ins
        </span>
      </div>
      <div className="week-grid">
        {dates.map((date) => {
          const key = toDateKey(date);
          const completed = habits.filter((habit) =>
            habit.completedDates.includes(key),
          ).length;
          const percent =
            habits.length === 0 ? 0 : Math.round((completed / habits.length) * 100);
          return (
            <div className="day-column" key={key}>
              <span>{date.toLocaleDateString("en", { weekday: "short" })}</span>
              <div className="day-track" aria-label={`${percent}% complete`}>
                <div
                  className="day-fill"
                  style={{ height: `${Math.max(percent, 8)}%` }}
                />
              </div>
              <strong>{date.getDate()}</strong>
            </div>
          );
        })}
      </div>
    </section>
  );
}
