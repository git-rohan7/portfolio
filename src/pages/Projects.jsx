import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { PROJECTS } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import SectionTitle from '../components/SectionTitle';
import { cn } from '../utils/cn';

export default function ProjectsPage() {
  const allTags = useMemo(() => {
    const tags = new Set(['All']);
    PROJECTS.forEach((p) => p.tags.forEach((t) => tags.add(t)));
    return Array.from(tags);
  }, []);

  const [activeTag, setActiveTag] = useState('All');
  const filtered =
    activeTag === 'All' ? PROJECTS : PROJECTS.filter((p) => p.tags.includes(activeTag));

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="pt-32"
    >
      <div className="section pt-0">
        <SectionTitle
          eyebrow="All Projects"
          title="Everything I've built"
          description="A complete list of the systems and platforms I've designed and shipped."
        />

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
      </div>
    </motion.main>
  );
}
