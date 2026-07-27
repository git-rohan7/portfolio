import { PROFILE, SOCIALS } from '../constants';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="section flex flex-col items-center gap-4 py-10 text-sm text-ink-faint sm:flex-row sm:justify-between">
        <p>
          © {year} {PROFILE.name}. Built with React + Tailwind.
        </p>
        <div className="flex items-center gap-5">
          {SOCIALS.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              aria-label={label}
              className="transition-colors hover:text-accent"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
