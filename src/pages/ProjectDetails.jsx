import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiExternalLink, FiGithub } from 'react-icons/fi';
import { getProjectBySlug } from '../data/projects';

function DetailBlock({ title, children }) {
  return (
    <div className="border-t border-line py-8 first:border-t-0 first:pt-0">
      <h2 className="mb-4 font-display text-xl font-medium text-ink">{title}</h2>
      {children}
    </div>
  );
}

export default function ProjectDetails() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  if (!project) return <Navigate to="/404" replace />;

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="pt-32"
    >
      <div className="section max-w-4xl pt-0">
        <Link
          to="/projects"
          className="mb-8 inline-flex items-center gap-2 text-sm text-ink-muted hover:text-ink"
        >
          <FiArrowLeft size={16} /> Back to projects
        </Link>

        <p className="eyebrow mb-3">{project.year}</p>
        <h1 className="text-3xl font-semibold sm:text-4xl">{project.title}</h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted">{project.tagline}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="chip">
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="btn-ghost"
          >
            <FiGithub size={16} /> GitHub
          </a>
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer" className="btn-primary">
              <FiExternalLink size={16} /> Live Demo
            </a>
          )}
        </div>

        {/* Hero image placeholder */}
        <div className="card mt-12 flex aspect-[16/7] items-center justify-center">
          <span className="font-mono text-xs uppercase tracking-widest text-ink-faint">
            Project hero image — src/assets
          </span>
        </div>

        <div className="mt-12">
          <DetailBlock title="Overview">
            <p className="leading-relaxed text-ink-muted">{project.tagline}</p>
          </DetailBlock>

          <DetailBlock title="Architecture">
            <div className="card flex aspect-[16/8] items-center justify-center">
              <span className="font-mono text-xs uppercase tracking-widest text-ink-faint">
                Architecture diagram — src/assets
              </span>
            </div>
          </DetailBlock>

          <DetailBlock title="Problem Statement">
            <p className="leading-relaxed text-ink-muted">{project.problem}</p>
          </DetailBlock>

          <DetailBlock title="Solution">
            <p className="leading-relaxed text-ink-muted">{project.solution}</p>
          </DetailBlock>

          <DetailBlock title="Key Features">
            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {project.features.map((f) => (
                <li key={f} className="flex gap-2 text-sm leading-relaxed text-ink-muted">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                  {f}
                </li>
              ))}
            </ul>
          </DetailBlock>

          <DetailBlock title="Tech Stack">
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>
          </DetailBlock>

          <DetailBlock title="Challenges">
            <ul className="space-y-2">
              {project.challenges.map((c) => (
                <li key={c} className="flex gap-2 text-sm leading-relaxed text-ink-muted">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                  {c}
                </li>
              ))}
            </ul>
          </DetailBlock>

          <DetailBlock title="Results">
            <ul className="space-y-2">
              {project.results.map((r) => (
                <li key={r} className="flex gap-2 text-sm leading-relaxed text-ink-muted">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                  {r}
                </li>
              ))}
            </ul>
          </DetailBlock>

          <DetailBlock title="Future Improvements">
            <ul className="space-y-2">
              {project.future.map((f) => (
                <li key={f} className="flex gap-2 text-sm leading-relaxed text-ink-muted">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                  {f}
                </li>
              ))}
            </ul>
          </DetailBlock>
        </div>
      </div>
    </motion.main>
  );
}
