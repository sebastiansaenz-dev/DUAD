import type {
  ComparativeSummaryData,
  DayOfWeek,
  Exercise,
  ExerciseShare,
  RoutineEntry,
  WeeklyRoutine,
} from "./types";

export function calculateExerciseCalories(exercise: Exercise): number {
  return exercise.durationMinutes * exercise.caloriesPerMinute;
}

export function calculatePace(exercise: Exercise): number | undefined {
  if (exercise.distanceKm === undefined || exercise.distanceKm <= 0) {
    return undefined;
  }

  return Math.round((exercise.durationMinutes / exercise.distanceKm) * 100) / 100;
}

export function calculateRoutineCalories(routine: WeeklyRoutine): number {
  return routine.entries.reduce((total: number, entry: RoutineEntry) => {
    return total + calculateExerciseCalories(entry.exercise);
  }, 0);
}

export function calculateAverageCaloriesPerTrainedDay(
  routine: WeeklyRoutine,
): number {
  const trainedDays = new Set<DayOfWeek>();

  for (const entry of routine.entries) {
    trainedDays.add(entry.day);
  }

  if (trainedDays.size === 0) {
    return 0;
  }

  return calculateRoutineCalories(routine) / trainedDays.size;
}

export function formatDuration(durationMinutes: number): string {
  const hours: number = Math.floor(durationMinutes / 60);
  const minutes: number = durationMinutes % 60;

  if (hours === 0) {
    return `${minutes}min`;
  }

  if (minutes === 0) {
    return `${hours}h`;
  }

  return `${hours}h ${minutes}min`;
}

export function findDayWithMostCalories(
  routine: WeeklyRoutine,
): DayOfWeek | undefined {
  const caloriesByDay = new Map<DayOfWeek, number>();

  for (const entry of routine.entries) {
    const current: number = caloriesByDay.get(entry.day) ?? 0;
    caloriesByDay.set(
      entry.day,
      current + calculateExerciseCalories(entry.exercise),
    );
  }

  let maxDay: DayOfWeek | undefined;
  let maxCalories: number = -1;

  for (const [day, calories] of caloriesByDay) {
    if (calories > maxCalories) {
      maxCalories = calories;
      maxDay = day;
    }
  }

  return maxDay;
}

export function buildComparativeSummary(
  routine: WeeklyRoutine,
): ComparativeSummaryData {
  const total: number = calculateRoutineCalories(routine);
  const shares: ExerciseShare[] = routine.entries.map(
    (entry: RoutineEntry) => {
      const calories: number = calculateExerciseCalories(entry.exercise);
      const percentOfTotal: number =
        total === 0 ? 0 : Math.round((calories / total) * 100);

      return {
        exercise: entry.exercise,
        calories,
        percentOfTotal,
      };
    },
  );

  let longest: Exercise | undefined;
  for (const entry of routine.entries) {
    if (
      longest === undefined ||
      entry.exercise.durationMinutes > longest.durationMinutes
    ) {
      longest = entry.exercise;
    }
  }

  let mostCalories: ExerciseShare | undefined;
  for (const share of shares) {
    if (
      mostCalories === undefined ||
      share.calories > mostCalories.calories
    ) {
      mostCalories = share;
    }
  }

  return { longest, mostCalories, shares };
}
