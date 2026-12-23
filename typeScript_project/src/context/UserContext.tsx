import { createContext, useContext, useState, type ReactNode } from "react";
import type { Routine, WeeklyRoutine } from "../types/training";

export type UserLevel = "Beginner" | "Intermediate" | "Advanced";

const emptyWeeklyRoutine = (): WeeklyRoutine => ({
  name: "",
  routines: [],
});

const assignedWeek = (
  weeklyRoutines: WeeklyRoutine[],
  assignedWeeklyIndex: number | null,
): WeeklyRoutine => {
  if (assignedWeeklyIndex === null) {
    return emptyWeeklyRoutine();
  }

  return weeklyRoutines[assignedWeeklyIndex] ?? emptyWeeklyRoutine();
};

export type UserProfile = {
  name: string;
  age: number;
  level: UserLevel;
  weeklyRoutines: WeeklyRoutine[];
  assignedWeeklyIndex: number | null;
  weeklyRoutine: WeeklyRoutine;
};

export type User = UserProfile;

type RegisterInput = Omit<
  UserProfile,
  "weeklyRoutine" | "weeklyRoutines" | "assignedWeeklyIndex"
>;

type UserContextValue = {
  user: User | null;
  register: (profile: RegisterInput) => void;
  addWeeklyRoutine: (name: string) => number | null;
  selectWeeklyRoutine: (index: number) => void;
  addRoutine: (routine: Routine, weekIndex?: number) => void;
  removeWeeklyRoutine: (weekIndex: number) => void;
  removeRoutine: (weekIndex: number, routineIndex: number) => void;
  logout: () => void;
};

const UserContext = createContext<UserContextValue | null>(null);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  const register = (profile: RegisterInput): void => {
    setUser({
      ...profile,
      weeklyRoutines: [],
      assignedWeeklyIndex: null,
      weeklyRoutine: emptyWeeklyRoutine(),
    });
  };

  const addWeeklyRoutine = (name: string): number | null => {
    let nextIndex: number | null = null;

    setUser((current: User | null) => {
      if (!current) {
        return current;
      }

      const nextWeek: WeeklyRoutine = {
        name,
        routines: [],
      };
      const weeklyRoutines: WeeklyRoutine[] = [
        ...current.weeklyRoutines,
        nextWeek,
      ];
      nextIndex = weeklyRoutines.length - 1;

      return {
        ...current,
        weeklyRoutines,
        assignedWeeklyIndex: nextIndex,
        weeklyRoutine: nextWeek,
      };
    });

    return nextIndex;
  };

  const selectWeeklyRoutine = (index: number): void => {
    setUser((current: User | null) => {
      if (!current) {
        return current;
      }

      if (index < 0 || index >= current.weeklyRoutines.length) {
        return current;
      }

      return {
        ...current,
        assignedWeeklyIndex: index,
        weeklyRoutine: current.weeklyRoutines[index] ?? emptyWeeklyRoutine(),
      };
    });
  };

  const addRoutine = (routine: Routine, weekIndex?: number): void => {
    setUser((current: User | null) => {
      if (!current) {
        return current;
      }

      const targetIndex: number | null =
        weekIndex !== undefined ? weekIndex : current.assignedWeeklyIndex;

      if (targetIndex === null || targetIndex < 0 || targetIndex >= current.weeklyRoutines.length) {
        return current;
      }

      const weeklyRoutines: WeeklyRoutine[] = current.weeklyRoutines.map(
        (week: WeeklyRoutine, index: number) => {
          if (index !== targetIndex) {
            return week;
          }

          return {
            ...week,
            routines: [...week.routines, routine],
          };
        },
      );

      return {
        ...current,
        weeklyRoutines,
        assignedWeeklyIndex: targetIndex,
        weeklyRoutine: assignedWeek(weeklyRoutines, targetIndex),
      };
    });
  };

  const removeWeeklyRoutine = (weekIndex: number): void => {
    setUser((current: User | null) => {
      if (!current) {
        return current;
      }

      if (weekIndex < 0 || weekIndex >= current.weeklyRoutines.length) {
        return current;
      }

      const weeklyRoutines: WeeklyRoutine[] = current.weeklyRoutines.filter(
        (_week: WeeklyRoutine, index: number) => index !== weekIndex,
      );

      let assignedWeeklyIndex: number | null = current.assignedWeeklyIndex;

      if (weeklyRoutines.length === 0) {
        assignedWeeklyIndex = null;
      } else if (assignedWeeklyIndex === weekIndex) {
        assignedWeeklyIndex = Math.min(weekIndex, weeklyRoutines.length - 1);
      } else if (assignedWeeklyIndex !== null && assignedWeeklyIndex > weekIndex) {
        assignedWeeklyIndex = assignedWeeklyIndex - 1;
      }

      return {
        ...current,
        weeklyRoutines,
        assignedWeeklyIndex,
        weeklyRoutine: assignedWeek(weeklyRoutines, assignedWeeklyIndex),
      };
    });
  };

  const removeRoutine = (weekIndex: number, routineIndex: number): void => {
    setUser((current: User | null) => {
      if (!current) {
        return current;
      }

      if (weekIndex < 0 || weekIndex >= current.weeklyRoutines.length) {
        return current;
      }

      const weeklyRoutines: WeeklyRoutine[] = current.weeklyRoutines.map(
        (week: WeeklyRoutine, index: number) => {
          if (index !== weekIndex) {
            return week;
          }

          return {
            ...week,
            routines: week.routines.filter(
              (_routine: Routine, currentIndex: number) =>
                currentIndex !== routineIndex,
            ),
          };
        },
      );

      const assignedWeeklyIndex: number | null = current.assignedWeeklyIndex;

      return {
        ...current,
        weeklyRoutines,
        weeklyRoutine: assignedWeek(weeklyRoutines, assignedWeeklyIndex),
      };
    });
  };

  const logout = (): void => {
    setUser(null);
  };

  return (
    <UserContext.Provider
      value={{
        user,
        register,
        addWeeklyRoutine,
        selectWeeklyRoutine,
        addRoutine,
        removeWeeklyRoutine,
        removeRoutine,
        logout,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
};
