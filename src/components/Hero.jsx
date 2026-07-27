import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowDown, FiDownload } from 'react-icons/fi';
import { PROFILE, SOCIALS, RESUME_FILE_PATH } from '../constants';
import { scrollToId } from '../utils/scroll';
import { useMousePosition } from '../hooks/useMousePosition';

/** Cycles through PROFILE.roles with a typewriter effect — the one place
 *  a typewriter earns its keep, since a rotating role list is genuinely
 *  sequential content, not decoration. */
function RoleTypewriter() {
  const roles = PROFILE.roles;
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    const speed = deleting ? 35 : 55;

    const timeout = setTimeout(() => {
      if (!deleting) {
        if (text.length < current.length) {
          setText(current.slice(0, text.length + 1));
        } else {
          setTimeout(() => setDeleting(true), 1400);
        }
      } else {
        if (text.length > 0) {
          setText(current.slice(0, text.length - 1));
        } else {
          setDeleting(false);
          setRoleIndex((i) => (i + 1) % roles.length);
        }
      }
    }, speed);

    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, deleting, roleIndex]);

  return (
    <span className="font-mono text-accent">
      {text}
      <span className="ml-0.5 animate-blink border-r-2 border-accent" />
    </span>
  );
}

export default function Hero() {
  const containerRef = useRef(null);
  const { x, y } = useMousePosition(containerRef);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative flex min-h-screen items-center overflow-hidden pt-28"
    >
      {/* Subtle mouse-follow glow — restrained, not a spotlight */}
      <div
        className="pointer-events-none absolute inset-0 opacity-70 transition-transform duration-300"
        style={{
          background: `radial-gradient(500px circle at ${x * 100}% ${y * 100}%, rgba(37,99,235,0.10), transparent 70%)`,
        }}
      />

      <div className="section relative flex flex-col gap-10 py-0">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-2 font-mono text-xs text-ink-faint"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-slow" />
          system.status — online · {PROFILE.location}
        </motion.div>

        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="mb-4 text-ink-muted"
            >
              Hey, I&apos;m
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl"
            >
              {PROFILE.name}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 h-8 text-lg sm:text-xl"
            >
              <RoleTypewriter />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted"
            >
              {PROFILE.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <a href={RESUME_FILE_PATH} download className="btn-primary">
                <FiDownload size={16} /> Download Resume
              </a>
              <button onClick={() => scrollToId('projects')} className="btn-ghost">
                View Projects
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.42 }}
              className="mt-10 flex items-center gap-5"
            >
              {SOCIALS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  aria-label={label}
                  className="text-ink-muted transition-colors duration-200 hover:text-accent"
                >
                  <Icon size={20} />
                </a>
              ))}
            </motion.div>
          </div>

          {/* Photograph placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto aspect-square w-full max-w-sm"
          >
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/30 via-accent/10 to-transparent blur-2xl" />
            <div className="card relative flex h-full w-full items-center justify-center overflow-hidden rounded-3xl">
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-b from-midnight-800 to-midnight-900">
                <span className="font-display text-6xl text-ink-faint">
                  {PROFILE.initials}
                </span>
              </div>
              <span className="absolute bottom-4 rounded-full bg-midnight-950/80 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-ink-faint">
                Add your photo — src/assets
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.button
        onClick={() => scrollToId('about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        aria-label="Scroll to About section"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-ink-faint transition-colors hover:text-accent"
      >
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2"
        >
          <span className="font-mono text-[10px] uppercase tracking-widest">Scroll</span>
          <FiArrowDown size={16} />
        </motion.span>
      </motion.button>
    </section>
  );
}
