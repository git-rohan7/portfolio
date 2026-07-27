import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowUpRight } from 'react-icons/fi';

export default function ProjectCard({ project, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
    >
      <Link to={`/projects/${project.slug}`} className="card group block h-full p-6">
        <div className="mb-6 flex aspect-[16/10] items-center justify-center rounded-xl border border-white/[0.05] bg-gradient-to-br from-midnight-800 to-midnight-900">
          <span className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
            Architecture diagram
          </span>
        </div>

        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-medium text-ink transition-colors group-hover:text-accent">
            {project.title}
          </h3>
          <FiArrowUpRight
            className="mt-1 shrink-0 text-ink-faint transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
            size={18}
          />
        </div>

        <p className="mt-3 text-sm leading-relaxed text-ink-muted">{project.tagline}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.slice(0, 4).map((tag) => (
            <span key={tag} className="chip">
              {tag}
            </span>
          ))}
        </div>

        {project.grant && (
          <p className="mt-5 font-mono text-xs text-accent">{project.grant}</p>
        )}
      </Link>
    </motion.div>
  );
}
