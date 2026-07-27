import { motion } from 'framer-motion';
import { PROFILE } from '../constants';

export default function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-4 bg-midnight-950"
    >
      <span className="font-display text-2xl text-ink">
        {PROFILE.initials}
        <span className="text-accent">.</span>
      </span>
      <div className="h-[2px] w-40 overflow-hidden rounded-full bg-white/[0.08]">
        <motion.div
          className="h-full w-1/2 rounded-full bg-gradient-to-r from-primary to-accent"
          animate={{ x: ['-100%', '200%'] }}
          transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
      <p className="font-mono text-xs uppercase tracking-widest text-ink-faint">Loading portfolio…</p>
    </motion.div>
  );
}
