import {
  calculateExerciseCalories,
  calculatePace,
  formatDuration,
} from "../stats";
import type { ExerciseShare, RoutineEntry } from "../types";

type ExerciseListProps = {
  entries: RoutineEntry[];
  shares: ExerciseShare[];
  totalCalories: number;
};

export function ExerciseList({
  entries,
  shares,
  totalCalories,
}: ExerciseListProps) {
  return (
    <section className="panel">
      <h2>Ejercicios registrados</h2>
      {entries.length === 0 ? (
        <p>Todavía no hay ejercicios en la rutina.</p>
      ) : (
        <ul className="exercise-list">
          {entries.map((entry: RoutineEntry, index: number) => {
            const pace: number | undefined = calculatePace(entry.exercise);
            const calories: number = calculateExerciseCalories(entry.exercise);
            const share: ExerciseShare | undefined = shares[index];

            return (
              <li key={`${entry.day}-${entry.exercise.name}-${index}`}>
                <strong>{entry.exercise.name}</strong>
                <span className="muted"> · {entry.day}</span>
                <div className="exercise-meta">
                  {formatDuration(entry.exercise.durationMinutes)}
                  {pace !== undefined
                    ? `  | Ritmo: ${pace.toFixed(2)} min/km`
                    : ""}
                  {`  | ${calories} cal`}
                  {share !== undefined ? ` (${share.percentOfTotal}%)` : ""}
                </div>
              </li>
            );
          })}
        </ul>
      )}
      <p className="total">Total: {totalCalories} cal</p>
    </section>
  );
}
