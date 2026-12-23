import { Link } from "react-router-dom";
import { useExercise } from "../../context/ExerciseContext";
import { useUser } from "../../context/UserContext";
import type { Exercise, Routine } from "../../types/training";
import {
  calculateAverageCaloriesPerTrainedDay,
  calculateCalories,
  calculatePace,
  findDayWithMostCalories,
  formatMinutesToHours,
  calculateTotalCaloriesPerWeek,
  type DayCalories,
} from "../../utils/utils";
import styles from "./styles/Workout.module.css";

const Workout = () => {
  const { user } = useUser();
  const { exercises } = useExercise();
  const routines: Routine[] = user?.weeklyRoutine.routines ?? [];
  const averageCaloriesPerTrainedDay: number =
    calculateAverageCaloriesPerTrainedDay(routines);
  const dayWithMostCalories: DayCalories | null =
    findDayWithMostCalories(routines);
  const totalCaloriesPerWeek: number = calculateTotalCaloriesPerWeek(routines)

  const totalCalories: number = exercises.reduce(
    (total: number, exercise: Exercise) => {
      return total + calculateCalories(exercise.duration, exercise.calorieBurnRate);
    },
    0,
  );

  const longest: Exercise | undefined = exercises.reduce(
    (current: Exercise | undefined, exercise: Exercise) => {
      if (!current || exercise.duration > current.duration) {
        return exercise;
      }
      return current;
    },
    undefined,
  );

  const mostCaloriesExercise: Exercise | undefined = exercises.reduce(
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
        <h2 className={styles.sectionTitle}>Registered Exercises</h2>
        <div className={styles.rule} />
        {exercises.length === 0 ? (
          <p className={styles.empty}>
            No registered exercises. Add them in{" "}
            <Link to="/exercises">Exercises</Link>.
          </p>
        ) : (
          <ul className={styles.list}>
            {exercises.map((exercise: Exercise, index: number) => {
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
        {exercises.length > 0 ? (
          <>
            <p>Calories share of total:</p>
            <ul className={styles.shareList}>
              {exercises.map((exercise: Exercise, index: number) => {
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
          Total calories per week:{" "}
          <strong>
            {totalCaloriesPerWeek} cal
          </strong>
        </p>
        <p>
          Average calories per trained day:{" "}
          <strong>
            {routines.length === 0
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
        {routines.length === 0 ? (
          <p className={styles.empty}>
            Rest days are skipped. Add routines in{" "}
            <Link to="/routines">Routines</Link>.
          </p>
        ) : null}
      </section>
    </div>
  );
};

export default Workout;
