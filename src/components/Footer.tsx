import { ArrowUp } from 'lucide-react';
import { emailHref, profile, quote } from '../data/content';
import { LiveClock, ResumeLink } from './Shared';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" id="footer">
      <div className="footer-inner">
        <p className="footer-quote">&ldquo;{quote}&rdquo;</p>

        <p className="footer-made">Designed &amp; Made by {profile.name}</p>

        <div className="footer-social">
          <a href={profile.github} target="_blank" rel="noreferrer noopener">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer noopener">
            LinkedIn
          </a>
          <a href={emailHref} target="_blank" rel="noreferrer noopener">
            Email
          </a>
          <ResumeLink className="footer-link" label="Resume" showIcon={false} />
        </div>

        <div className="footer-bottom">
          <span>
            {year}. All rights reserved · {profile.name}
          </span>
          <LiveClock className="footer-clock" />
          <button type="button" className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <ArrowUp size={11} aria-hidden="true" />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
