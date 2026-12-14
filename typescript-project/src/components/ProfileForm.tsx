import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  EXPERIENCE_LEVELS,
  type ExperienceLevel,
  type User,
} from "../types";

type ProfileFormProps = {
  user: User;
  onSave: (profile: {
    name: string;
    age: number;
    experienceLevel: ExperienceLevel;
  }) => void;
};

export function ProfileForm({ user, onSave }: ProfileFormProps) {
  const [name, setName] = useState<string>(user.name);
  const [age, setAge] = useState<string>(String(user.age));
  const [experienceLevel, setExperienceLevel] = useState<ExperienceLevel>(
    user.experienceLevel,
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    const parsedAge: number = Number(age);

    if (name.trim() === "" || Number.isNaN(parsedAge) || parsedAge <= 0) {
      return;
    }

    onSave({
      name: name.trim(),
      age: parsedAge,
      experienceLevel,
    });
  }

  return (
    <form className="panel" onSubmit={handleSubmit}>
      <h2>Perfil de usuario</h2>
      <label>
        Nombre
        <input
          type="text"
          value={name}
          onChange={(event: ChangeEvent<HTMLInputElement>) =>
            setName(event.target.value)
          }
          required
        />
      </label>
      <label>
        Edad
        <input
          type="number"
          min={1}
          value={age}
          onChange={(event: ChangeEvent<HTMLInputElement>) =>
            setAge(event.target.value)
          }
          required
        />
      </label>
      <label>
        Nivel de experiencia
        <select
          value={experienceLevel}
          onChange={(event: ChangeEvent<HTMLSelectElement>) =>
            setExperienceLevel(event.target.value as ExperienceLevel)
          }
        >
          {EXPERIENCE_LEVELS.map((level: ExperienceLevel) => (
            <option key={level} value={level}>
              {level}
            </option>
          ))}
        </select>
      </label>
      <button type="submit">Guardar perfil</button>
    </form>
  );
}
