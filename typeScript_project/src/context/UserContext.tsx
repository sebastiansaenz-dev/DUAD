import { createContext, useContext, useState, type ReactNode } from "react";
import type { Routine, WeeklyRoutine } from "../types/training";

export type UserLevel = "Beginner" | "Intermediate" | "Advanced";

export type UserProfile = {
  name: string;
  age: number;
  level: UserLevel;
  weeklyRoutine: WeeklyRoutine;
};

export type User = UserProfile;

type RegisterInput = Omit<UserProfile, "weeklyRoutine">;

type UserContextValue = {
  user: User | null;
  register: (profile: RegisterInput) => void;
  addRoutine: (routine: Routine) => void;
  logout: () => void;
};

const UserContext = createContext<UserContextValue | null>(null);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  const register = (profile: RegisterInput): void => {
    setUser({
      ...profile,
      weeklyRoutine: {
        name: "Weekly routine",
        routines: [],
      },
    });
  };

  const addRoutine = (routine: Routine): void => {
    setUser((current: User | null) => {
      if (!current) {
        return current;
      }

      return {
        ...current,
        weeklyRoutine: {
          ...current.weeklyRoutine,
          routines: [...current.weeklyRoutine.routines, routine],
        },
      };
    });
  };

  const logout = (): void => {
    setUser(null);
  };

  return (
    <UserContext.Provider value={{ user, register, addRoutine, logout }}>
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
