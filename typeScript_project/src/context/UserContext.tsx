import { createContext, useContext, useState, type ReactNode } from "react";

export type UserLevel = "Beginner" | "Intermediate" | "Advanced";

export type UserProfile = {
  name: string;
  age: number;
  level: UserLevel;
};

export type User = UserProfile;

type UserContextValue = {
  user: User | null;
  register: (profile: UserProfile) => void;
  logout: () => void;
};

const UserContext = createContext<UserContextValue | null>(null);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  const register = (profile: UserProfile): void => {
    setUser(profile);
  };

  const logout = (): void => {
    setUser(null); 
  };

  return (
    <UserContext.Provider value={{ user, register, logout }}>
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
