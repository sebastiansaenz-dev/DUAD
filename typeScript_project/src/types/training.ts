

export type Exercise = {
    name: string;
    duration: number;
    calorieBurnRate: number;
    distance?: number;
}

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

export type Routine = {
    day: DayOfWeek;
    exercises: Exercise[];
    totalCalories: number;
}

export type WeeklyRoutine = {
    name: string;
    routines: Routine[];
}