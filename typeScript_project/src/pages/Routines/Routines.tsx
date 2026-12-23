import { useState, type ChangeEvent, type MouseEvent, type SubmitEvent } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { useUser } from "../../context/UserContext";
import type { WeeklyRoutine } from "../../types/training";
import { calculateTotalCaloriesPerWeek } from "../../utils/utils";
import styles from "./styles/Routines.module.css";

const Routines = () => {
  const { user, addWeeklyRoutine, selectWeeklyRoutine, removeWeeklyRoutine } =
    useUser();
  const weeklyRoutines: WeeklyRoutine[] = user?.weeklyRoutines ?? [];
  const [showForm, setShowForm] = useState<boolean>(false);
  const [name, setName] = useState<string>("");
  const [error, setError] = useState<string | null>(null);

  const resetForm = (): void => {
    setName("");
    setError(null);
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>): void => {
    event.preventDefault();
    setError(null);

    if (!user) {
      setError("Register a profile before adding weekly routines.");
      return;
    }

    const trimmedName: string = name.trim();
    if (trimmedName === "") {
      setError("Give your weekly routine a name.");
      return;
    }

    addWeeklyRoutine(trimmedName);
    resetForm();
    setShowForm(false);
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Weekly routines</h1>
        <button
          className={styles.button}
          type="button"
          onClick={() => {
            if (!user) {
              setShowForm(false);
              setError("Register a profile before adding weekly routines.");
              return;
            }

            setShowForm((open: boolean) => !open);
            setError(null);
          }}
        >
          {showForm ? "Cancel" : "New weekly routine"}
        </button>
      </header>
      {error && !showForm ? <p className={styles.error}>{error}</p> : null}
      <AnimatePresence>
        {showForm ? (
          <motion.div
            key="new-weekly-routine-form"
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

      {weeklyRoutines.length === 0 ? (
        <p className={styles.empty}>No weekly routines yet.</p>
      ) : (
        <ul className={styles.grid}>
          {weeklyRoutines.map((week: WeeklyRoutine, index: number) => {
            const isAssigned: boolean = user?.assignedWeeklyIndex === index;

            return (
              <motion.li
                key={`${week.name}-${index}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, delay: Math.min(index, 8) * 0.03 }}
              >
                <article className={styles.card}>
                  <div className={styles.cardBody}>
                    <Link
                      className={styles.cardLink}
                      to={`/routines/${index}`}
                      onClick={() => selectWeeklyRoutine(index)}
                    >
                      <h2 className={styles.cardTitle}>{week.name}</h2>
                      <p className={styles.cardMeta}>
                        {week.routines.length === 1
                          ? "1 day"
                          : `${week.routines.length} days`}
                        {isAssigned ? " · Assigned" : ""}
                      </p>
                      <p className={styles.cardCal}>
                        {Math.round(
                          calculateTotalCaloriesPerWeek(week.routines),
                        )}{" "}
                        cal
                      </p>
                    </Link>
                    <button
                      className={styles.delete}
                      type="button"
                      aria-label={`Delete ${week.name}`}
                      onClick={(event: MouseEvent<HTMLButtonElement>) => {
                        event.preventDefault();
                        event.stopPropagation();
                        removeWeeklyRoutine(index);
                      }}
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
                </article>
              </motion.li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default Routines;
