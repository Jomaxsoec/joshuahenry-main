import { motion, useScroll, useSpring } from "framer-motion";

/** Thin gradient bar at the top of the window showing how far the page is scrolled. */
const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] origin-left z-[60] bg-gradient-to-r from-violet-500 via-purple-400 to-fuchsia-400"
    />
  );
};

export default ScrollProgress;
