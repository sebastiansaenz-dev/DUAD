import { createContext, useContext, useState, type ReactNode } from "react";
import type { Routine } from "../types/training";

type RoutineContextValue = {
  routines: Routine[];
  addRoutine: (routine: Routine) => void;
};

const RoutineContext = createContext<RoutineContextValue | null>(null);

export const RoutineProvider = ({ children }: { children: ReactNode }) => {
  const [routines, setRoutines] = useState<Routine[]>([]);

  const addRoutine = (routine: Routine): void => {
    setRoutines((current: Routine[]) => [...current, routine]);
  };

  return (
    <RoutineContext.Provider value={{ routines, addRoutine }}>
      {children}
    </RoutineContext.Provider>
  );
};

export const useRoutine = () => {
  const context = useContext(RoutineContext);
  if (!context) {
    throw new Error("useRoutine must be used within a RoutineProvider");
  }
  return context;
};
