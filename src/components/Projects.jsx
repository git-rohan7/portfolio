import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../data/projects';
import SectionTitle from './SectionTitle';
import ProjectCard from './ProjectCard';
import { cn } from '../utils/cn';

export default function Projects() {
  const allTags = useMemo(() => {
    const tags = new Set(['All']);
    PROJECTS.forEach((p) => p.tags.forEach((t) => tags.add(t)));
    return Array.from(tags);
  }, []);

  const [activeTag, setActiveTag] = useState('All');

  const filtered =
    activeTag === 'All' ? PROJECTS : PROJECTS.filter((p) => p.tags.includes(activeTag));

  return (
    <section id="projects" className="section">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
        <SectionTitle
          eyebrow="Projects"
          title="Selected work"
          description="A few systems I've designed, built, and shipped — spanning embedded AI, robotics, and full-stack platforms."
        />
        <Link to="/projects" className="link-underline text-sm font-medium text-ink-muted hover:text-ink">
          View all projects →
        </Link>
      </div>

      <div className="mb-10 flex flex-wrap gap-2">
        {allTags.map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveTag(tag)}
            className={cn(
              'rounded-full border px-4 py-1.5 text-xs font-medium transition-colors duration-200',
              activeTag === tag
                ? 'border-accent/40 bg-accent/10 text-accent'
                : 'border-white/[0.08] text-ink-muted hover:border-white/[0.2] hover:text-ink'
            )}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
