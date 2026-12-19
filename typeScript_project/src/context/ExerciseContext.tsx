import { createContext, useContext, useState, type ReactNode } from "react";
import type { Exercise } from "../types/training";

type ExerciseContextValue = {
    exercises: Exercise[];
    addExercise: (exercise: Exercise) => void;
    removeExercise: (index: number) => void;
}

const ExerciseContext = createContext<ExerciseContextValue | null>(null)



export const ExerciseProvider = ({ children }: { children: ReactNode }) => {
    const [exercises, setExercises] = useState<Exercise[]>([])

    const addExercise = (exercise: Exercise): void => {
        setExercises([...exercises, exercise])
    }

    const removeExercise = (index: number): void => {
        setExercises((current: Exercise[]) =>
            current.filter((_exercise: Exercise, currentIndex: number) => currentIndex !== index),
        )
    }

    return (
        <ExerciseContext.Provider value={{ exercises, addExercise, removeExercise }}>
            {children}
        </ExerciseContext.Provider>
    )
}

export const useExercise = () => {
    const context = useContext(ExerciseContext)
    if (!context) {
        throw new Error("useExercise must be used within a ExerciseProvider")
    }
    return context
}