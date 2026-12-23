import { useState, type ChangeEvent, type SubmitEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useExercise } from "../../context/ExerciseContext";
import type { Exercise } from "../../types/training";
import styles from "./styles/Exercises.module.css";
import { formatMinutesToHours } from "../../utils/utils";
import { useUser } from "../../context/UserContext";

const Exercises = () => {
  const { user } = useUser()
  const { exercises, addExercise, removeExercise } = useExercise();
  const [showForm, setShowForm] = useState<boolean>(false);
  const [name, setName] = useState<string>("");
  const [duration, setDuration] = useState<string>("");
  const [calorieBurnRate, setCalorieBurnRate] = useState<string>("");
  const [distance, setDistance] = useState<string>("");
  const [error, setError] = useState<string | null>(null);

  const resetForm = (): void => {
    setName("");
    setDuration("");
    setCalorieBurnRate("");
    setDistance("");
    setError(null);
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>): void => {
    event.preventDefault();
    setError(null);

    const trimmedName: string = name.trim();
    const parsedDuration: number = Number(duration);
    const parsedRate: number = Number(calorieBurnRate);
    const parsedDistance: number = Number(distance);

    if (
      trimmedName === "" ||
      !Number.isFinite(parsedDuration) ||
      parsedDuration <= 0 ||
      !Number.isFinite(parsedRate) ||
      parsedRate <= 0
    ) {
      setError("Name, duration and cal/min are required.");
      return;
    }

    const nextExercise: Exercise = {
      name: trimmedName,
      duration: parsedDuration,
      calorieBurnRate: parsedRate,
    };

    if (
      distance.trim() !== "" &&
      Number.isFinite(parsedDistance) &&
      parsedDistance > 0
    ) {
      nextExercise.distance = parsedDistance;
    }

    addExercise(nextExercise);
    resetForm();
    setShowForm(false);
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Exercises</h1>
        <button
          className={styles.button}
          type="button"
          onClick={() => {

            if (!user) {
              setShowForm(false);
              setError("Register a profile before adding exercises.");
              return;
            }

            setShowForm((open: boolean) => !open);
            setError(null);
          }}
        >
          {showForm ? "Cancel" : "New Exercise"}
        </button>
      </header>

      <AnimatePresence>
        {showForm ? (
          <motion.div
            key="new-exercise-form"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: "hidden" }}
          >
            <form className={styles.form} onSubmit={handleSubmit}>
              <label className={styles.field}>
                Name
                <input
                  type="text"
                  value={name}
                  onChange={(event: ChangeEvent<HTMLInputElement>) =>
                    setName(event.target.value)
                  }
                  required
                />
              </label>
              <label className={styles.field}>
                Duration (min)
                <input
                  type="number"
                  min={1}
                  value={duration}
                  onChange={(event: ChangeEvent<HTMLInputElement>) =>
                    setDuration(event.target.value)
                  }
                  required
                />
              </label>
              <label className={styles.field}>
                Cal / min
                <input
                  type="number"
                  min={0.1}
                  step="0.1"
                  value={calorieBurnRate}
                  onChange={(event: ChangeEvent<HTMLInputElement>) =>
                    setCalorieBurnRate(event.target.value)
                  }
                  required
                />
              </label>
              <label className={styles.field}>
                Distance (km)
                <input
                  type="number"
                  min={0.1}
                  step="0.1"
                  value={distance}
                  onChange={(event: ChangeEvent<HTMLInputElement>) =>
                    setDistance(event.target.value)
                  }
                />
              </label>
              {error ? <p className={styles.error}>{error}</p> : null}
              <button className={styles.button} type="submit">
                Save
              </button>
            </form>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {error ? <p className={styles.error}>{error}</p> : null}

      {exercises.length === 0 ? (
        <p className={styles.empty}>No exercises yet.</p>
      ) : (
        <>
        <ul className={styles.grid}>
        {exercises.map((exercise: Exercise, index: number) => (
          <motion.li
            key={`${exercise.name}-${index}`}
            className={styles.card}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, delay: Math.min(index, 8) * 0.03 }}
          >
            <div className={styles.cardBody}>
              <h2 className={styles.cardTitle}>{exercise.name}</h2>
              <p className={styles.cardMeta}>
                {formatMinutesToHours(exercise.duration)}
                {exercise.distance !== undefined
                  ? ` · ${exercise.distance} km`
                  : ""}
              </p>
              <p className={styles.cardCal}>
                {Math.round(exercise.duration * exercise.calorieBurnRate)} cal
              </p>
              <button
                className={styles.delete}
                type="button"
                aria-label={`Delete ${exercise.name}`}
                onClick={() => removeExercise(index)}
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
        ))}
      </ul>
        </>
      )}
    </div>
  );
};

export default Exercises;
