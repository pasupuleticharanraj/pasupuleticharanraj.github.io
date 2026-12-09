import { useEffect, useState } from 'react';
import { Menu, Star, X } from 'lucide-react';
import { navSections, profile } from '../data/content';
import { ResumeLink } from './Shared';

const watchedSections = ['home', 'about', 'skills', 'projects', 'journey', 'education', 'contact'];

function useActiveSection() {
  const [active, setActive] = useState('home');

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          setActive(visible.target.id);
        }
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    );

    watchedSections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, []);

  return active;
}

export function Navbar() {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  const desktopLinks = navSections.filter((section) =>
    ['home', 'about', 'projects'].includes(section.id),
  );

  const isActive = (id: string) => (id === 'about' ? active === 'about' || active === 'skills' : active === id);

  return (
    <header className="navbar">
      <nav className="navbar-inner" aria-label="Main navigation">
        <a className="nav-brand" href="#home" aria-label={`${profile.name} — back to top`}>
          PC<span aria-hidden="true">.</span>
        </a>

        <div className="navbar-links">
          {desktopLinks.map((section) => (
            <a
              key={section.id}
              className="navbar-link"
              href={`#${section.id}`}
              aria-current={isActive(section.id) ? 'true' : undefined}
            >
              {section.label}
            </a>
          ))}
          <ResumeLink className="navbar-link nav-resume" label="Resume" showIcon={false} />
        </div>

        <div className="navbar-right-actions">
          <a
            className="navbar-star"
            href={profile.github}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`Open the GitHub profile of ${profile.name}`}
          >
            <Star className="navbar-star-icon" size={13} fill="currentColor" aria-hidden="true" />
            <span>Open-source</span>
          </a>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={17} aria-hidden="true" /> : <Menu size={17} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <div className="mobile-menu" id="mobile-menu" hidden={!open}>
        <div className="mobile-menu-panel">
          <ul className="mobile-menu-list">
            {navSections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  aria-current={isActive(section.id) ? 'true' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {section.label}
                </a>
              </li>
            ))}
            <li>
              <ResumeLink className="mobile-menu-resume" label="Resume (PDF)" showIcon={false} />
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
