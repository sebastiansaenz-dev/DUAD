import type { DayOfWeek, Exercise, Routine } from "../types/training";
import { DAYS_OF_WEEK } from "../types/training";

const JS_WEEKDAYS: readonly DayOfWeek[] = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
];

export type DayCalories = {
    day: DayOfWeek;
    calories: number;
};

export const formatMinutesToHours = (totalMinutes: number): string => {
    if (!Number.isFinite(totalMinutes) || totalMinutes <= 0) {
        return "0min"
    }

    const hours = Math.floor(totalMinutes / 60)
    const absMinutes = Math.floor(Math.abs(totalMinutes))
    const minutes = absMinutes % 60

    if (hours > 0 && minutes === 0) {
        return `${hours}h`
    }

    if (hours > 0) {
        return `${hours}h ${minutes}min`
    }

    return `${minutes}min`

}

export const calculateCalories = (duration: number, calorieBurnRate: number): number => {
    return duration * calorieBurnRate
}

export const calculatePace = (duration: number, distance?: number): number | null => {
    if (distance === undefined || distance <= 0) {
        return null
    }

    return Number((duration / distance).toFixed(2))
}

export const calculateAverageCaloriesPerTrainedDay = (
    routines: Routine[],
): number => {
    const trainedDays: Set<DayOfWeek> = new Set(
        routines.map((routine: Routine) => routine.day),
    )

    if (trainedDays.size === 0) {
        return 0
    }

    const totalCalories: number = routines.reduce(
        (total: number, routine: Routine) => total + routine.totalCalories,
        0,
    )

    return totalCalories / trainedDays.size
}

export const findDayWithMostCalories = (
    routines: Routine[],
): DayCalories | null => {
    const caloriesByDay: Partial<Record<DayOfWeek, number>> = {}

    routines.forEach((routine: Routine) => {
        const current: number = caloriesByDay[routine.day] ?? 0
        caloriesByDay[routine.day] = current + routine.totalCalories
    })

    let topDay: DayCalories | null = null

    DAYS_OF_WEEK.forEach((day: DayOfWeek) => {
        const calories: number | undefined = caloriesByDay[day]
        if (calories === undefined) {
            return
        }

        if (!topDay || calories > topDay.calories) {
            topDay = { day, calories }
        }
    })

    return topDay
}

export const calculateTotalCaloriesPerWeek = (routines: Routine[]) => {

    if (routines.length === 0) {
        return 0
    }

    const totalCalories = routines.reduce((total: number, routine: Routine) => total + routine.totalCalories, 0)
    return totalCalories
}

export const getTodayDayOfWeek = (): DayOfWeek => {
    const jsDay: number = new Date().getDay()
    return JS_WEEKDAYS[jsDay] ?? "Monday"
}

export const getExercisesForDay = (
    routines: Routine[],
    day: DayOfWeek,
): Exercise[] => {
    return routines
        .filter((routine: Routine) => routine.day === day)
        .flatMap((routine: Routine) =>
            routine.exercises.map((exercise: Exercise) => ({ ...exercise })),
        )
}