import { useState, type ChangeEvent, type SubmitEvent } from "react";
import { Link, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { useExercise } from "../../context/ExerciseContext";
import { useUser } from "../../context/UserContext";
import type { DayOfWeek, Exercise, Routine, WeeklyRoutine } from "../../types/training";
import { DAYS_OF_WEEK } from "../../types/training";
import {
  calculateAverageCaloriesPerTrainedDay,
  calculateCalories,
  findDayWithMostCalories,
  formatMinutesToHours,
  type DayCalories,
} from "../../utils/utils";
import styles from "./styles/Routines.module.css";

const WeeklyRoutineDetail = () => {
  const { weekIndex } = useParams();
  const { exercises } = useExercise();
  const { user, addRoutine, removeRoutine } = useUser();
  const parsedIndex: number = Number(weekIndex);
  const week: WeeklyRoutine | undefined = Number.isInteger(parsedIndex)
    ? user?.weeklyRoutines[parsedIndex]
    : undefined;
  const routines: Routine[] = week?.routines ?? [];
  const averageCaloriesPerTrainedDay: number =
    calculateAverageCaloriesPerTrainedDay(routines);
  const dayWithMostCalories: DayCalories | null =
    findDayWithMostCalories(routines);
  const [showForm, setShowForm] = useState<boolean>(false);
  const [day, setDay] = useState<DayOfWeek>("Monday");
  const [selectedIndexes, setSelectedIndexes] = useState<number[]>([]);
  const [error, setError] = useState<string | null>(null);

  const resetForm = (): void => {
    setDay("Monday");
    setSelectedIndexes([]);
    setError(null);
  };

  const toggleExercise = (index: number): void => {
    setSelectedIndexes((current: number[]) => {
      if (current.includes(index)) {
        return current.filter((item: number) => item !== index);
      }
      return [...current, index];
    });
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>): void => {
    event.preventDefault();
    setError(null);

    if (!user || !week) {
      setError("Register a profile before adding routines.");
      return;
    }

    const selectedExercises: Exercise[] = selectedIndexes
      .map((index: number) => exercises[index])
      .filter((exercise: Exercise | undefined): exercise is Exercise => {
        return exercise !== undefined;
      })
      .map((exercise: Exercise) => ({ ...exercise }));

    if (selectedExercises.length === 0) {
      setError("Choose at least one exercise from the catalog.");
      return;
    }

    const totalCalories: number = selectedExercises.reduce(
      (total: number, exercise: Exercise) => {
        return (
          total +
          calculateCalories(exercise.duration, exercise.calorieBurnRate)
        );
      },
      0,
    );

    const nextRoutine: Routine = {
      day,
      exercises: selectedExercises,
      totalCalories,
    };

    addRoutine(nextRoutine, parsedIndex);
    resetForm();
    setShowForm(false);
  };

  if (!week) {
    return (
      <div className={styles.page}>
        <p className={styles.empty}>Weekly routine not found.</p>
        <Link className={styles.back} to="/routines">
          Back to weekly routines
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <Link className={styles.back} to="/routines">
            Weekly routines
          </Link>
          <h1 className={styles.title}>{week.name}</h1>
        </div>
        <button
          className={styles.button}
          type="button"
          onClick={() => {
            setShowForm((open: boolean) => !open);
            setError(null);
          }}
        >
          {showForm ? "Cancel" : "Add exercise"}
        </button>
      </header>
      <AnimatePresence>
        {showForm ? (
          <motion.div
            key="new-day-form"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: "hidden" }}
          >
            <form className={styles.form} onSubmit={handleSubmit}>
              <label className={styles.field}>
                Day
                <select
                  value={day}
                  onChange={(event: ChangeEvent<HTMLSelectElement>) =>
                    setDay(event.target.value as DayOfWeek)
                  }
                >
                  {DAYS_OF_WEEK.map((weekday: DayOfWeek) => (
                    <option key={weekday} value={weekday}>
                      {weekday}
                    </option>
                  ))}
                </select>
              </label>

              <fieldset className={styles.catalog}>
                <legend>Exercises</legend>
                {exercises.length === 0 ? (
                  <p className={styles.empty}>
                    Add exercises in the Exercises tab first.
                  </p>
                ) : (
                  exercises.map((exercise: Exercise, index: number) => (
                    <label
                      key={`${exercise.name}-${index}`}
                      className={styles.check}
                    >
                      <input
                        type="checkbox"
                        checked={selectedIndexes.includes(index)}
                        onChange={() => toggleExercise(index)}
                      />
                      {exercise.name}
                    </label>
                  ))
                )}
              </fieldset>

              {error ? <p className={styles.error}>{error}</p> : null}
              <button className={styles.button} type="submit">
                Save
              </button>
            </form>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {routines.length === 0 ? (
        <p className={styles.empty}>No exercises in this weekly routine yet.</p>
      ) : (
        <>
          <p className={styles.summary}>
            Average calories per trained day:{" "}
            <strong>{Math.round(averageCaloriesPerTrainedDay)} cal</strong>
          </p>
          <p className={styles.summary}>
            Highest calorie day:{" "}
            <strong>
              {dayWithMostCalories
                ? `${dayWithMostCalories.day} (${Math.round(dayWithMostCalories.calories)} cal)`
                : "—"}
            </strong>
          </p>
          <ul className={styles.grid}>
            {routines.map((routine: Routine, index: number) => {
              const totalMinutes: number = routine.exercises.reduce(
                (total: number, exercise: Exercise) => total + exercise.duration,
                0,
              );
              const names: string = routine.exercises
                .map((exercise: Exercise) => exercise.name)
                .join(", ");

              return (
                <motion.li
                  key={`${routine.day}-${index}`}
                  className={styles.card}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.22,
                    delay: Math.min(index, 8) * 0.03,
                  }}
                >
                  <div className={styles.cardBody}>
                    <h2 className={styles.cardTitle}>{routine.day}</h2>
                    <p className={styles.cardMeta}>{names}</p>
                    <p className={styles.cardCal}>
                      {formatMinutesToHours(totalMinutes)} ·{" "}
                      {Math.round(routine.totalCalories)} cal
                    </p>
                    <button
                      className={styles.delete}
                      type="button"
                      aria-label={`Delete ${routine.day}`}
                      onClick={() => removeRoutine(parsedIndex, index)}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M3 6h18" />
                        <path d="M8 6V4h8v2" />
                        <path d="M19 6l-1 14H6L5 6" />
                        <path d="M10 11v6" />
                        <path d="M14 11v6" />
                      </svg>
                    </button>
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </>
      )}
    </div>
  );
};

export default WeeklyRoutineDetail;
