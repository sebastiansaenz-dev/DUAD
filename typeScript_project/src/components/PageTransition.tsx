import { motion } from "motion/react";
import { Outlet } from "react-router-dom";

const PageTransition = () => {
  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.2, ease: "easeInOut" }}
    >
      <Outlet />
    </motion.main>
  );
};

export default PageTransition;
