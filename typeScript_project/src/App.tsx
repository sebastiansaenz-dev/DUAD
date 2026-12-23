import { AnimatePresence } from "motion/react";
import { Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import PageTransition from "./components/PageTransition";
import Exercises from "./pages/Exercises/Exercises.tsx";
import Home from "./pages/Home/Home.tsx";
import Profile from "./pages/Profile/Profile.tsx";
import Register from "./pages/Register/Register.tsx";
import Routines from "./pages/Routines/Routines.tsx";
import WeeklyRoutineDetail from "./pages/Routines/WeeklyRoutineDetail.tsx";
import Workout from "./pages/Workout/Workout.tsx";

const App = () => {
  const location = useLocation();

  return (
    <>
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route element={<PageTransition />}>
            <Route path="/" element={<Home />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/register" element={<Register />} />
            <Route path="/workout" element={<Workout />} />
            <Route path="/exercises" element={<Exercises />} />
            <Route path="/routines" element={<Routines />} />
            <Route path="/routines/:weekIndex" element={<WeeklyRoutineDetail />} />
          </Route>
        </Routes>
      </AnimatePresence>
    </>
  );
};

export default App;
