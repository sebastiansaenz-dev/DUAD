import { useState, type ChangeEvent, type FormEvent } from "react";
import { DAYS_OF_WEEK, type DayOfWeek, type Exercise } from "../types";

type ExerciseFormProps = {
  onAdd: (day: DayOfWeek, exercise: Exercise) => void;
};

export function ExerciseForm({ onAdd }: ExerciseFormProps) {
  const [name, setName] = useState<string>("");
  const [durationMinutes, setDurationMinutes] = useState<string>("");
  const [caloriesPerMinute, setCaloriesPerMinute] = useState<string>("");
  const [distanceKm, setDistanceKm] = useState<string>("");
  const [day, setDay] = useState<DayOfWeek>("Monday");

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();

    const parsedDuration: number = Number(durationMinutes);
    const parsedCalories: number = Number(caloriesPerMinute);
    const parsedDistance: number = Number(distanceKm);

    if (
      name.trim() === "" ||
      Number.isNaN(parsedDuration) ||
      parsedDuration <= 0 ||
      Number.isNaN(parsedCalories) ||
      parsedCalories <= 0
    ) {
      return;
    }

    const exercise: Exercise = {
      name: name.trim(),
      durationMinutes: parsedDuration,
      caloriesPerMinute: parsedCalories,
    };

    if (distanceKm.trim() !== "" && !Number.isNaN(parsedDistance) && parsedDistance > 0) {
      exercise.distanceKm = parsedDistance;
    }

    onAdd(day, exercise);
    setName("");
    setDurationMinutes("");
    setCaloriesPerMinute("");
    setDistanceKm("");
  }

  return (
    <form className="panel" onSubmit={handleSubmit}>
      <h2>Registrar ejercicio</h2>
      <label>
        Día de la semana
        <select
          value={day}
          onChange={(event: ChangeEvent<HTMLSelectElement>) =>
            setDay(event.target.value as DayOfWeek)
          }
        >
          {DAYS_OF_WEEK.map((weekDay: DayOfWeek) => (
            <option key={weekDay} value={weekDay}>
              {weekDay}
            </option>
          ))}
        </select>
      </label>
      <label>
        Nombre
        <input
          type="text"
          value={name}
          onChange={(event: ChangeEvent<HTMLInputElement>) =>
            setName(event.target.value)
          }
          required
        />
      </label>
      <label>
        Duración (minutos)
        <input
          type="number"
          min={1}
          value={durationMinutes}
          onChange={(event: ChangeEvent<HTMLInputElement>) =>
            setDurationMinutes(event.target.value)
          }
          required
        />
      </label>
      <label>
        Calorías por minuto
        <input
          type="number"
          min={0.1}
          step="0.1"
          value={caloriesPerMinute}
          onChange={(event: ChangeEvent<HTMLInputElement>) =>
            setCaloriesPerMinute(event.target.value)
          }
          required
        />
      </label>
      <label>
        Distancia (km, opcional)
        <input
          type="number"
          min={0.01}
          step="0.01"
          value={distanceKm}
          onChange={(event: ChangeEvent<HTMLInputElement>) =>
            setDistanceKm(event.target.value)
          }
        />
      </label>
      <button type="submit">Agregar ejercicio</button>
    </form>
  );
}
