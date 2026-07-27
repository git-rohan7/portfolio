import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiCheckCircle } from 'react-icons/fi';
import { ACHIEVEMENTS, STATS } from '../data/achievements';
import SectionTitle from './SectionTitle';
import { cn } from '../utils/cn';

function StatCounter({ value, prefix = '', suffix = '', label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1200;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [inView, value]);

  return (
    <div ref={ref} className="card p-6 text-center">
      <p className="font-display text-3xl font-semibold text-ink sm:text-4xl">
        {prefix}
        {display}
        {suffix}
      </p>
      <p className="mt-2 text-xs uppercase tracking-widest text-ink-faint">{label}</p>
    </div>
  );
}

export default function Achievements() {
  return (
    <section id="achievements" className="section">
      <SectionTitle eyebrow="Achievements" title="Milestones along the way" />

      <div className="mb-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {STATS.map((stat) => (
          <StatCounter key={stat.label} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {ACHIEVEMENTS.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className={cn('card flex gap-4 p-6', item.placeholder && 'border-dashed opacity-70')}
          >
            <FiCheckCircle className="mt-0.5 shrink-0 text-accent" size={20} />
            <div>
              <h3 className="text-base font-medium text-ink">{item.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
