export type CaloriesPerMinute = number;

export type ExperienceLevel = "beginner" | "intermediate" | "advanced";

export const EXPERIENCE_LEVELS: readonly ExperienceLevel[] = [
  "beginner",
  "intermediate",
  "advanced",
];

export type DayOfWeek =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

export const DAYS_OF_WEEK: readonly DayOfWeek[] = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export type Exercise = {
  name: string;
  durationMinutes: number;
  caloriesPerMinute: CaloriesPerMinute;
  distanceKm?: number;
};

export type RoutineEntry = {
  day: DayOfWeek;
  exercise: Exercise;
};

export type WeeklyRoutine = {
  name: string;
  entries: RoutineEntry[];
};

export type User = {
  name: string;
  age: number;
  experienceLevel: ExperienceLevel;
  routine: WeeklyRoutine;
};

export type ExerciseShare = {
  exercise: Exercise;
  calories: number;
  percentOfTotal: number;
};

export type ComparativeSummaryData = {
  longest: Exercise | undefined;
  mostCalories: ExerciseShare | undefined;
  shares: ExerciseShare[];
};
