import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useUser, type UserLevel } from "../../context/UserContext";
import styles from "./styles/Register.module.css";

const LEVELS: UserLevel[] = ["Beginner", "Intermediate", "Advanced"];

type RegisterFormValues = {
  name: string;
  age: number;
  level: UserLevel;
};

const Register = () => {
  const { register: registerUser } = useUser();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    defaultValues: {
      name: "",
      age: undefined,
      level: "Beginner",
    },
  });
  const [levelOpen, setLevelOpen] = useState(false);
  const levelRef = useRef<HTMLDivElement>(null);
  const selectedLevel = watch("level");

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (!levelRef.current?.contains(event.target as Node)) {
        setLevelOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, []);

  const onSubmit = (data: RegisterFormValues) => {
    registerUser({
      name: data.name.trim(),
      age: data.age,
      level: data.level,
    });
    navigate("/workout");
  };

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Register</h1>
      <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
        <label className={styles.field} htmlFor="name">
          Name
          <input
            id="name"
            type="text"
            {...register("name", {
              required: "Name is required",
              validate: (value: string) =>
                value.trim() !== "" || "Name is required",
            })}
          />
          {errors.name ? (
            <span role="alert" className={styles.error}>
              {errors.name.message}
            </span>
          ) : null}
        </label>

        <label className={styles.field} htmlFor="age">
          Age
          <input
            id="age"
            type="number"
            min={1}
            {...register("age", {
              required: "Age is required",
              valueAsNumber: true,
              min: { value: 1, message: "Enter a valid age" },
              validate: (value: number) =>
                Number.isInteger(value) || "Enter a valid age",
            })}
          />
          {errors.age ? (
            <span role="alert" className={styles.error}>
              {errors.age.message}
            </span>
          ) : null}
        </label>

        <div className={styles.field}>
          <span id="level-label">Level</span>
          <div className={styles.select} ref={levelRef}>
            <button
              type="button"
              className={styles.selectTrigger}
              aria-haspopup="listbox"
              aria-expanded={levelOpen}
              aria-labelledby="level-label"
              onClick={() => setLevelOpen((open: boolean) => !open)}
            >
              {selectedLevel}
              <svg
                className={`${styles.selectChevron} ${levelOpen ? styles.selectChevronOpen : ""}`}
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            {levelOpen ? (
              <ul className={styles.selectMenu} role="listbox" aria-labelledby="level-label">
                {LEVELS.map((option: UserLevel) => (
                  <li key={option}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={option === selectedLevel}
                      className={`${styles.selectOption} ${
                        option === selectedLevel ? styles.selectOptionActive : ""
                      }`}
                      onClick={() => {
                        setValue("level", option, { shouldValidate: true });
                        setLevelOpen(false);
                      }}
                    >
                      {option}
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          <input type="hidden" {...register("level", { required: true })} />
        </div>

        <button className={styles.submit} type="submit">
          Create account
        </button>
      </form>
    </div>
  );
};

export default Register;
