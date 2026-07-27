import { motion } from 'framer-motion';

/**
 * Consistent section heading: eyebrow label + display heading + optional
 * supporting copy. Kept in one place so every section shares the same rhythm.
 */
export default function SectionTitle({ eyebrow, title, description, align = 'left' }) {
  const alignment = align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col gap-3 max-w-2xl ${alignment} mb-12`}
    >
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="text-3xl sm:text-4xl font-medium">{title}</h2>
      {description && <p className="text-ink-muted text-base leading-relaxed">{description}</p>}
    </motion.div>
  );
}
