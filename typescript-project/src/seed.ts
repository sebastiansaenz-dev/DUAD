import type { User } from "./types";

export const SAMPLE_USER: User = {
  name: "María López",
  age: 28,
  experienceLevel: "intermediate",
  routine: {
    name: "Semana 1",
    entries: [
      {
        day: "Monday",
        exercise: {
          name: "Running",
          durationMinutes: 45,
          caloriesPerMinute: 10.4,
          distanceKm: 45 / 8.65,
        },
      },
      {
        day: "Wednesday",
        exercise: {
          name: "Squats",
          durationMinutes: 30,
          caloriesPerMinute: 10,
        },
      },
      {
        day: "Friday",
        exercise: {
          name: "Swimming",
          durationMinutes: 60,
          caloriesPerMinute: 12,
          distanceKm: 9.6,
        },
      },
    ],
  },
};
