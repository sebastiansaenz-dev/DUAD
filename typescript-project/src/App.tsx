import { useState, type ChangeEvent, type FormEvent } from "react";
import { ComparativeSummary } from "./components/ComparativeSummary";
import { ExerciseForm } from "./components/ExerciseForm";
import { ExerciseList } from "./components/ExerciseList";
import { ProfileForm } from "./components/ProfileForm";
import { SAMPLE_USER } from "./seed";
import {
  buildComparativeSummary,
  calculateAverageCaloriesPerTrainedDay,
  calculateRoutineCalories,
  findDayWithMostCalories,
} from "./stats";
import type {
  ComparativeSummaryData,
  DayOfWeek,
  Exercise,
  ExperienceLevel,
  User,
} from "./types";
import "./App.css";

function App() {
  const [user, setUser] = useState<User>(SAMPLE_USER);
  const [routineName, setRoutineName] = useState<string>(SAMPLE_USER.routine.name);

  const summary: ComparativeSummaryData = buildComparativeSummary(user.routine);
  const totalCalories: number = calculateRoutineCalories(user.routine);
  const averageCalories: number = calculateAverageCaloriesPerTrainedDay(
    user.routine,
  );
  const peakDay: DayOfWeek | undefined = findDayWithMostCalories(user.routine);

  function handleSaveProfile(profile: {
    name: string;
    age: number;
    experienceLevel: ExperienceLevel;
  }): void {
    setUser((current: User) => ({
      ...current,
      name: profile.name,
      age: profile.age,
      experienceLevel: profile.experienceLevel,
    }));
  }

  function handleAddExercise(day: DayOfWeek, exercise: Exercise): void {
    setUser((current: User) => ({
      ...current,
      routine: {
        ...current.routine,
        entries: [...current.routine.entries, { day, exercise }],
      },
    }));
  }

  function handleRoutineNameBlur(): void {
    setUser((current: User) => ({
      ...current,
      routine: {
        ...current.routine,
        name: routineName.trim() === "" ? current.routine.name : routineName.trim(),
      },
    }));
  }

  return (
    <main className="app">
      <header>
        <p className="eyebrow">FitTracker · Sprint 0</p>
        <h1>Registro de entrenamientos</h1>
      </header>

      <section className="panel profile-card">
        <h2>Perfil de Usuario</h2>
        <p>Nombre: {user.name}</p>
        <p>Edad: {user.age}</p>
        <p>Nivel: {user.experienceLevel}</p>
        <p>
          Rutina: {user.routine.name} ({user.routine.entries.length} entradas)
        </p>
      </section>

      <div className="layout">
        <div className="column">
          <ProfileForm user={user} onSave={handleSaveProfile} />
          <form
            className="panel"
            onSubmit={(event: FormEvent<HTMLFormElement>) =>
              event.preventDefault()
            }
          >
            <h2>Rutina semanal</h2>
            <label>
              Nombre de la rutina
              <input
                type="text"
                value={routineName}
                onChange={(event: ChangeEvent<HTMLInputElement>) =>
                  setRoutineName(event.target.value)
                }
                onBlur={handleRoutineNameBlur}
              />
            </label>
          </form>
          <ExerciseForm onAdd={handleAddExercise} />
        </div>
        <div className="column">
          <ExerciseList
            entries={user.routine.entries}
            shares={summary.shares}
            totalCalories={totalCalories}
          />
          <ComparativeSummary
            summary={summary}
            peakDay={peakDay}
            averageCalories={averageCalories}
          />
        </div>
      </div>
    </main>
  );
}

export default App;
