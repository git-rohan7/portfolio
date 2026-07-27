import { motion } from 'framer-motion';
import { FiCloud, FiCpu, FiEye, FiTerminal, FiWifi } from 'react-icons/fi';
import SectionTitle from './SectionTitle';
import { label } from 'framer-motion/client';

const INTERESTS = [
  {label: 'Software Development',icon:FiCloud},
  { label: 'Machine Learning', icon: FiCpu },
  { label: 'Computer Vision', icon: FiEye },
  { label: 'Artificial Intelligence', icon: FiTerminal },
  { label: 'IoT & Robotics', icon: FiWifi },
];

export default function About() {
  return (
    <section id="about" className="section">
      <SectionTitle
        eyebrow="About"
        title="Building systems that understand the world, not just the data."
      />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_0.8fr]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="space-y-5 text-base leading-relaxed text-ink-muted"
        >
          <p>
            I&apos;m an undergraduate pursuing a{' '}
            <span className="text-ink">B.Tech in Robotics and Artificial Intelligence</span> at the{' '}
            <span className="text-ink">Institute of Engineering and Management, Kolkata</span>. My
            work sits at the intersection of software and hardware — teaching a system to sense its
            environment, reason about it, and act on that reasoning without a human in the loop.
          </p>
          <p>
            I&apos;m drawn to problems where <span className="text-ink">machine learning</span>{' '}
            has to survive contact with the real world: unreliable sensors, limited power budgets,
            and connectivity that can&apos;t be assumed. That interest has taken me through{' '}
            <span className="text-ink">computer vision</span>,{' '}
            <span className="text-ink">IoT</span>, and{' '}
            <span className="text-ink">backend development</span>, usually all on the same project.
          </p>
          <p>
            Outside of specific domains, what I actually enjoy is{' '}
            <span className="text-ink">problem solving</span> — breaking a messy, real-world
            requirement down into something a system can be built and tested against, and then
            building it.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-2 gap-4"
        >
          {INTERESTS.map(({ label, icon: Icon }) => (
            <div key={label} className="card flex flex-col gap-3 p-5">
              <Icon className="text-accent" size={20} />
              <span className="text-sm font-medium text-ink">{label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
