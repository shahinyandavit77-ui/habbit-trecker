import { useState, type FormEvent } from "react";
import type { HabitCategory } from "../types";
import { Icon } from "./Icon";

interface AddHabitFormProps {
  onAdd: (habit: {
    name: string;
    category: HabitCategory;
    color: string;
  }) => void;
}

const colors = ["#f97316", "#2563eb", "#8b5cf6", "#10b981", "#ec4899"];

export function AddHabitForm({ onAdd }: AddHabitFormProps) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState<HabitCategory>("Health");
  const [color, setColor] = useState(colors[0]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    onAdd({ name: trimmed, category, color });
    setName("");
  };

  return (
    <form className="add-form" onSubmit={submit}>
      <label htmlFor="habit-name">Create a new habit</label>
      <div className="form-row">
        <input
          id="habit-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="e.g. Drink 8 glasses of water"
          maxLength={60}
          required
        />
        <select
          aria-label="Habit category"
          value={category}
          onChange={(event) => setCategory(event.target.value as HabitCategory)}
        >
          <option>Health</option>
          <option>Mindfulness</option>
          <option>Learning</option>
          <option>Productivity</option>
          <option>Other</option>
        </select>
        <button type="submit" className="primary-button">
          <Icon name="plus" />
          Add habit
        </button>
      </div>
      <fieldset className="color-picker">
        <legend>Choose a color</legend>
        {colors.map((option) => (
          <label key={option}>
            <input
              type="radio"
              name="habit-color"
              value={option}
              checked={color === option}
              onChange={() => setColor(option)}
            />
            <span style={{ background: option }} />
            <span className="sr-only">Use {option}</span>
          </label>
        ))}
      </fieldset>
    </form>
  );
}
