import { formatDuration } from "../stats";
import type { ComparativeSummaryData, DayOfWeek } from "../types";

type ComparativeSummaryProps = {
  summary: ComparativeSummaryData;
  peakDay: DayOfWeek | undefined;
  averageCalories: number;
};

export function ComparativeSummary({
  summary,
  peakDay,
  averageCalories,
}: ComparativeSummaryProps) {
  return (
    <section className="panel">
      <h2>Resumen comparativo</h2>
      {summary.longest === undefined || summary.mostCalories === undefined ? (
        <p>Agrega ejercicios para ver el resumen.</p>
      ) : (
        <ul className="summary-list">
          <li>
            Mayor duración: {summary.longest.name} (
            {formatDuration(summary.longest.durationMinutes)})
          </li>
          <li>
            Más calorías: {summary.mostCalories.exercise.name} (
            {summary.mostCalories.calories} cal,{" "}
            {summary.mostCalories.percentOfTotal}% del total)
          </li>
          <li>
            Promedio por día entrenado: {averageCalories.toFixed(2)} cal
          </li>
          {peakDay !== undefined ? (
            <li>Día con más calorías: {peakDay}</li>
          ) : null}
        </ul>
      )}
    </section>
  );
}
