import { ArrowDown, Github, Linkedin, MapPin } from 'lucide-react';
import { profile } from '../data/content';
import { LiveClock, ResumeLink } from './Shared';

export function Hero() {
  return (
    <section className="section hero" id="home" aria-labelledby="hero-name">
      <div className="hero-profile">
        <div className="hero-avatar">
          <img
            src="/charanraj-profile.webp"
            alt={`Portrait of ${profile.name}`}
            width={1051}
            height={1128}
            decoding="async"
          />
          <span className="hero-avatar-status" aria-hidden="true" />
        </div>

        <div className="hero-info">
          <div className="hero-name-row">
            <h1 className="hero-name" id="hero-name">
              {profile.name}
            </h1>
          </div>

          <a className="hero-handle" href={profile.github} target="_blank" rel="noreferrer noopener">
            {profile.handle}
          </a>

          <span className="hero-role">{profile.title}</span>

          <div className="hero-meta">
            <span className="hero-meta-item">
              <MapPin size={11} aria-hidden="true" />
              {profile.location}
            </span>
            <span className="hero-meta-dot" aria-hidden="true">
              •
            </span>
            <LiveClock />
          </div>
        </div>
      </div>

      <h2 className="hero-headline hero-enter" style={{ animationDelay: '60ms' }}>
        {profile.headline}
      </h2>
      <p className="hero-intro hero-enter" style={{ animationDelay: '120ms' }}>
        {profile.subtitle}. {profile.intro}
      </p>

      <div className="hero-actions hero-enter" style={{ animationDelay: '180ms' }}>
        <a className="btn btn-primary" href="#projects">
          View Projects
          <ArrowDown size={15} aria-hidden="true" />
        </a>
        <ResumeLink />
        <a className="btn" href={profile.github} target="_blank" rel="noreferrer noopener">
          <Github size={15} aria-hidden="true" />
          GitHub
        </a>
        <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer noopener">
          <Linkedin size={15} aria-hidden="true" />
          LinkedIn
        </a>
      </div>
    </section>
  );
}
