import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';
import { NAV_LINKS, PROFILE } from '../constants';
import { useActiveSection } from '../hooks/useActiveSection';
import { scrollToId } from '../utils/scroll';
import { cn } from '../utils/cn';
import ThemeToggle from './ThemeToggle';

const SECTION_IDS = ['home', 'about', 'skills', 'projects', 'education', 'certifications', 'contact'];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const activeSection = useActiveSection(location.pathname === '/' ? SECTION_IDS : []);

  const handleNavClick = (href) => (e) => {
    setOpen(false);
    if (href.startsWith('/#')) {
      e.preventDefault();
      const id = href.replace('/#', '');
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => scrollToId(id), 60);
      } else {
        scrollToId(id);
      }
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-content px-6 sm:px-8 lg:px-10">
        <div className="mt-4 flex items-center justify-between rounded-2xl border border-white/[0.06] bg-midnight-950/70 px-4 py-3 backdrop-blur-xl">
          <Link
            to="/"
            onClick={handleNavClick('/#home')}
            className="font-display text-lg font-semibold tracking-tight text-ink"
          >
            {PROFILE.initials}
            <span className="text-accent">.</span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const sectionId = link.href.replace('/#', '');
              const isActive =
                link.href.startsWith('/#') &&
                location.pathname === '/' &&
                activeSection === sectionId;

              return (
                <Link
                  key={link.label}
                  to={link.href.startsWith('/#') ? '/' : link.href}
                  onClick={handleNavClick(link.href)}
                  className={cn(
                    'rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200',
                    isActive || location.pathname === link.href
                      ? 'bg-white/[0.06] text-ink'
                      : 'text-ink-muted hover:text-ink'
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label="Toggle menu"
              aria-expanded={open}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.1] text-ink lg:hidden"
            >
              {open ? <FiX size={16} /> : <FiMenu size={16} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="mt-2 flex flex-col gap-1 rounded-2xl border border-white/[0.06] bg-midnight-950/95 p-3 backdrop-blur-xl lg:hidden"
            >
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  to={link.href.startsWith('/#') ? '/' : link.href}
                  onClick={handleNavClick(link.href)}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-ink-muted hover:bg-white/[0.05] hover:text-ink"
                >
                  {link.label}
                </Link>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
