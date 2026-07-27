import { motion } from 'framer-motion';
import { SKILL_GROUPS } from '../data/skills';
import SectionTitle from './SectionTitle';

export default function Skills() {
  return (
    <section id="skills" className="section">
      <SectionTitle
        eyebrow="Skills"
        title="A toolkit spanning software and hardware."
        description="From core CS fundamentals to the embedded hardware that turns a model's output into a physical action."
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((group, i) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
            className="card flex flex-col gap-4 p-6"
          >
            <div>
              <h3 className="text-lg font-medium text-ink">{group.title}</h3>
              <p className="mt-1 text-sm text-ink-muted">{group.description}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span key={skill} className="chip">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
