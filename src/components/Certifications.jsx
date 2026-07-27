import { motion } from 'framer-motion';
import { FiAward } from 'react-icons/fi';
import { CERTIFICATIONS } from '../data/certifications';
import SectionTitle from './SectionTitle';
import { cn } from '../utils/cn';

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <SectionTitle eyebrow="Certifications" title="Formal learning, verified" />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {CERTIFICATIONS.map((cert, i) => (
          <motion.div
            key={cert.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
            className={cn(
              'card flex flex-col gap-4 p-6',
              cert.placeholder && 'border-dashed opacity-70'
            )}
          >
            <FiAward className="text-accent" size={20} />
            <div>
              <h3 className="text-base font-medium text-ink">{cert.title}</h3>
              <p className="mt-1 text-sm text-ink-muted">{cert.issuer}</p>
            </div>
            <span className="mt-auto font-mono text-xs text-ink-faint">{cert.period}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
