import { Github, Linkedin, Mail } from 'lucide-react';
import { aboutBullets, emailHref, profile } from '../data/content';
import { BracketHeading } from './BracketHeading';
import { Reveal } from './Reveal';
import { ResumeLink, SocialRow } from './Shared';

function withHighlights(text: string, highlights?: string[]) {
  if (!highlights || highlights.length === 0) {
    return text;
  }

  const pattern = new RegExp(`(${highlights.map((item) => item.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g');
  const parts = text.split(pattern);

  return parts.map((part, index) =>
    highlights.includes(part) ? <strong key={index}>{part}</strong> : <span key={index}>{part}</span>,
  );
}

export function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-heading">
      <div className="hero-divider" aria-hidden="true" />
      <BracketHeading id="about-heading">About Me</BracketHeading>

      <Reveal>
        <ul className="about-bio">
          {aboutBullets.map((bullet) => (
            <li key={bullet.text.slice(0, 24)}>
              <span className="about-bio-dot" aria-hidden="true" />
              <span>{withHighlights(bullet.text, bullet.strong)}</span>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal delay={60}>
        <div className="connect-cards">
          <div className="connect-card">
            <span className="connect-card-icon" aria-hidden="true">
              <Github size={17} />
            </span>
            <span className="connect-card-text">
              <span className="connect-card-name">{profile.name}</span>
              <span className="connect-card-sub">{profile.handle}</span>
            </span>
            <a
              className="connect-card-btn"
              href={profile.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Open GitHub profile"
            >
              GitHub
            </a>
          </div>

          <div className="connect-card">
            <span className="connect-card-icon" aria-hidden="true">
              <Linkedin size={17} />
            </span>
            <span className="connect-card-text">
              <span className="connect-card-name">{profile.name}</span>
              <span className="connect-card-sub">AI Backend Developer</span>
            </span>
            <a
              className="connect-card-btn is-primary"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Open LinkedIn profile"
            >
              Connect
            </a>
          </div>
        </div>
      </Reveal>

      <Reveal delay={90}>
        <div className="hero-actions">
          <a className="btn" href={emailHref} target="_blank" rel="noreferrer noopener">
            <Mail size={15} aria-hidden="true" />
            Email Me
          </a>
          <SocialRow />
          <ResumeLink className="btn" label="Resume" />
        </div>
      </Reveal>
    </section>
  );
}
