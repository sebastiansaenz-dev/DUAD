# FitTracker (Sprint 0)

MVP en TypeScript y React para registrar un perfil, una rutina semanal y ejercicios, y calcular estadísticas de entrenamiento. Todo vive en memoria: al recargar la página el estado vuelve al ejemplo inicial.

## Requisitos

- Node.js 20 o superior

## Ejecución

```bash
cd typescript-project
npm install
npm run dev
```

Abre la URL que imprime Vite (por defecto `http://localhost:5173`).

## Typecheck estricto

```bash
npm run typecheck
```

Equivale a `tsc --noEmit -p tsconfig.app.json --strict`.

## Qué incluye este sprint

- Tipos de dominio: `Exercise`, `RoutineEntry`, `WeeklyRoutine`, `User`
- Nivel de experiencia limitado a `beginner | intermediate | advanced`
- Distancia opcional en ejercicios (ritmo solo si hay km)
- Calorías, ritmo, total de rutina, promedio por día entrenado y formato de duración
- Resumen comparativo al agregar ejercicios
- Bonus: alias `CaloriesPerMinute` y `findDayWithMostCalories`
