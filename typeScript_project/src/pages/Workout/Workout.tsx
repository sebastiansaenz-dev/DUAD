import { type ChangeEvent } from "react";
import { Link } from "react-router-dom";
import { useUser } from "../../context/UserContext";
import type { DayOfWeek, Exercise, Routine, WeeklyRoutine } from "../../types/training";
import {
  calculateAverageCaloriesPerTrainedDay,
  calculateCalories,
  calculatePace,
  findDayWithMostCalories,
  formatMinutesToHours,
  getExercisesForDay,
  getTodayDayOfWeek,
  type DayCalories,
} from "../../utils/utils";
import styles from "./styles/Workout.module.css";

const Workout = () => {
  const { user, selectWeeklyRoutine } = useUser();
  const weeklyRoutines: WeeklyRoutine[] = user?.weeklyRoutines ?? [];
  const selectedWeek: WeeklyRoutine | null =
    user?.assignedWeeklyIndex === null || user?.assignedWeeklyIndex === undefined
      ? null
      : (user.weeklyRoutines[user.assignedWeeklyIndex] ?? null);
  const weekRoutines: Routine[] = selectedWeek?.routines ?? [];
  const today: DayOfWeek = getTodayDayOfWeek();
  const todayExercises: Exercise[] = getExercisesForDay(weekRoutines, today);
  const averageCaloriesPerTrainedDay: number =
    calculateAverageCaloriesPerTrainedDay(weekRoutines);
  const dayWithMostCalories: DayCalories | null =
    findDayWithMostCalories(weekRoutines);

  const totalCalories: number = todayExercises.reduce(
    (total: number, exercise: Exercise) => {
      return total + calculateCalories(exercise.duration, exercise.calorieBurnRate);
    },
    0,
  );

  const longest: Exercise | undefined = todayExercises.reduce(
    (current: Exercise | undefined, exercise: Exercise) => {
      if (!current || exercise.duration > current.duration) {
        return exercise;
      }
      return current;
    },
    undefined,
  );

  const mostCaloriesExercise: Exercise | undefined = todayExercises.reduce(
    (current: Exercise | undefined, exercise: Exercise) => {
      if (!current) {
        return exercise;
      }
      const currentCal: number = calculateCalories(
        current.duration,
        current.calorieBurnRate,
      );
      const nextCal: number = calculateCalories(
        exercise.duration,
        exercise.calorieBurnRate,
      );
      return nextCal > currentCal ? exercise : current;
    },
    undefined,
  );

  const mostCaloriesValue: number = mostCaloriesExercise
    ? calculateCalories(
        mostCaloriesExercise.duration,
        mostCaloriesExercise.calorieBurnRate,
      )
    : 0;
  const mostCaloriesPercent: number =
    totalCalories === 0
      ? 0
      : Number(((mostCaloriesValue / totalCalories) * 100).toFixed(0));

  const percentOfTotal = (calories: number): number => {
    if (totalCalories === 0) {
      return 0;
    }
    return Number(((calories / totalCalories) * 100).toFixed(0));
  };

  const handleSelectWeek = (event: ChangeEvent<HTMLSelectElement>): void => {
    selectWeeklyRoutine(Number(event.target.value));
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Workout</h1>
      </header>

      <section>
        <h2 className={styles.sectionTitle}>User Profile</h2>
        <div className={styles.rule} />
        {user ? (
          <dl className={styles.profile}>
            <div>
              <dt>Name</dt>
              <dd>{user.name}</dd>
            </div>
            <div>
              <dt>Age</dt>
              <dd>{user.age}</dd>
            </div>
            <div>
              <dt>Level</dt>
              <dd>{user.level.toLowerCase()}</dd>
            </div>
          </dl>
        ) : (
          <p className={styles.empty}>
            No user profile. <Link to="/register">Register</Link> to see your
            data.
          </p>
        )}
      </section>

      <section>
        <h2 className={styles.sectionTitle}>Weekly routine</h2>
        <div className={styles.rule} />
        {user && weeklyRoutines.length > 0 ? (
          <label className={styles.field}>
            Choose a weekly routine
            <select
              value={
                user.assignedWeeklyIndex === null
                  ? ""
                  : String(user.assignedWeeklyIndex)
              }
              onChange={handleSelectWeek}
            >
              <option value="" disabled>
                Select a weekly routine
              </option>
              {weeklyRoutines.map((week: WeeklyRoutine, index: number) => (
                <option key={`${week.name}-${index}`} value={String(index)}>
                  {week.name}
                </option>
              ))}
            </select>
          </label>
        ) : (
          <p className={styles.empty}>
            No weekly routines yet. Create one in{" "}
            <Link to="/routines">Routines</Link>.
          </p>
        )}
      </section>

      <section>
        <h2 className={styles.sectionTitle}>Today · {today}</h2>
        <div className={styles.rule} />
        {!selectedWeek ? (
          <p className={styles.empty}>
            Choose a weekly routine to see today&apos;s exercises.
          </p>
        ) : todayExercises.length === 0 ? (
          <p className={styles.empty}>
            Rest day. This weekly routine has no exercises for {today}.
          </p>
        ) : (
          <ul className={styles.list}>
            {todayExercises.map((exercise: Exercise, index: number) => {
              const calories: number = calculateCalories(
                exercise.duration,
                exercise.calorieBurnRate,
              );
              const pace: number | null = calculatePace(
                exercise.duration,
                exercise.distance,
              );

              return (
                <li key={`${exercise.name}-${index}`} className={styles.row}>
                  <span className={styles.name}>{exercise.name}</span>
                  <span>{formatMinutesToHours(exercise.duration)}</span>
                  <span className={styles.pace}>
                    {pace !== null ? `Ritmo: ${pace.toFixed(2)} min/km` : ""}
                  </span>
                  <span className={styles.cal}>
                    {Math.round(calories)} cal ({percentOfTotal(calories)}%)
                  </span>
                </li>
              );
            })}
          </ul>
        )}
        <div className={styles.rule} />
        <p className={styles.total}>
          Total: <strong>{Math.round(totalCalories)} cal</strong>
        </p>
      </section>

      <section>
        <h2 className={styles.sectionTitle}>Comparative Summary</h2>
        {longest ? (
          <p>
            Longest duration:{" "}
            <strong>
              {`${longest.name} (${longest.duration} min)`}
            </strong>
          </p>
        ) : (
          <p className={styles.empty}>No exercises to compare.</p>
        )}
        {mostCaloriesExercise ? (
          <p>
            Most calories:{" "}
            <strong>
              {`${mostCaloriesExercise.name} (${Math.round(mostCaloriesValue)} cal, ${mostCaloriesPercent}% of total)`}
            </strong>
          </p>
        ) : null}
        {todayExercises.length > 0 ? (
          <>
            <p>Calories share of total:</p>
            <ul className={styles.shareList}>
              {todayExercises.map((exercise: Exercise, index: number) => {
                const calories: number = calculateCalories(
                  exercise.duration,
                  exercise.calorieBurnRate,
                );

                return (
                  <li key={`${exercise.name}-share-${index}`}>
                    {exercise.name}:{" "}
                    <strong>{percentOfTotal(calories)}%</strong>
                  </li>
                );
              })}
            </ul>
          </>
        ) : null}
        <p>
          Average calories per trained day:{" "}
          <strong>
            {weekRoutines.length === 0
              ? "—"
              : `${Math.round(averageCaloriesPerTrainedDay)} cal`}
          </strong>
        </p>
        <p>
          Highest calorie day:{" "}
          <strong>
            {dayWithMostCalories
              ? `${dayWithMostCalories.day} (${Math.round(dayWithMostCalories.calories)} cal)`
              : "—"}
          </strong>
        </p>
        {weekRoutines.length === 0 ? (
          <p className={styles.empty}>
            Rest days are skipped. Add days in{" "}
            <Link to="/routines">Routines</Link>.
          </p>
        ) : null}
      </section>
    </div>
  );
};

export default Workout;
