import { motion, useSpring } from 'framer-motion';
import { useEffect } from 'react';
import { useScrollProgress } from '../hooks/useScrollProgress';

/** Thin, subtle progress indicator pinned under the navbar. */
export default function ScrollProgress() {
  const progress = useScrollProgress();
  const scaleX = useSpring(0, { stiffness: 200, damping: 30, mass: 0.2 });

  useEffect(() => {
    scaleX.set(progress);
  }, [progress, scaleX]);

  return (
    <motion.div
      className="fixed left-0 top-0 z-[60] h-[2px] w-full origin-left bg-gradient-to-r from-primary to-accent"
      style={{ scaleX }}
    />
  );
}
