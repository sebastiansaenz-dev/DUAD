# FitTracker

React + TypeScript + Vite app for tracking exercises, routines, and a workout summary. Data lives in memory only: a full page reload clears the catalog, routines, and the registered user.

## Requirements

- [Node.js](https://nodejs.org/) 20 or later
- npm (comes with Node.js)

## Run locally

From this folder (`typeScript_project`):

```bash
npm install
npm run dev
```

Vite prints a local URL (usually `http://localhost:5173`). Open it in the browser.

## App routes

| Path         | Page                                            |
| ------------ | ----------------------------------------------- |
| `/`          | Home                                            |
| `/register`  | Create a user profile                           |
| `/profile`   | View profile                                    |
| `/exercises` | Exercise catalog                                |
| `/routines`  | Weekly routines                                 |
| `/workout`   | Profile, catalog stats, and comparative summary |

There is no backend. Register first if you want the Workout profile section to show your name, age, and level.
