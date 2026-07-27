import { motion } from 'framer-motion';

/**
 * Generic vertical timeline. Takes items with { title, subtitle, period,
 * description } — used by Education, and reusable for any future
 * chronological content (e.g. work experience).
 */
export default function Timeline({ items }) {
  return (
    <div className="relative border-l border-line pl-8">
      {items.map((item, i) => (
        <motion.div
          key={item.title + i}
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          className="relative pb-10 last:pb-0"
        >
          <span className="absolute -left-[2.35rem] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-midnight-950" />
          <p className="eyebrow mb-2">{item.period}</p>
          <h3 className="text-lg font-medium text-ink">{item.title}</h3>
          {item.subtitle && <p className="mt-1 text-sm text-accent">{item.subtitle}</p>}
          {item.description && (
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted">
              {item.description}
            </p>
          )}
        </motion.div>
      ))}
    </div>
  );
}
