import { useEffect, useState } from 'react';
import { Download, ExternalLink, Github, Linkedin, Mail } from 'lucide-react';
import { emailHref, profile } from '../data/content';
import { useResumeState } from './useResumeState';
import { istClock } from '../lib/clock';

export function LiveClock({ className = 'hero-meta-item mono' }: { className?: string }) {
  const [time, setTime] = useState(() => istClock());

  useEffect(() => {
    const timer = window.setInterval(() => setTime(istClock()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span className={className} aria-label={`Local time in India: ${time}`}>
      {time}
    </span>
  );
}

type ResumeLinkProps = {
  className?: string;
  label?: string;
  showIcon?: boolean;
};

/** Download link that only activates when /Charanraj_Resume.pdf really exists. */
export function ResumeLink({ className = 'btn', label = 'Download Resume', showIcon = true }: ResumeLinkProps) {
  const state = useResumeState();

  if (state === 'available') {
    return (
      <a className={className} href={profile.resumePath} download="Charanraj_Resume.pdf">
        {showIcon && <Download size={15} aria-hidden="true" />}
        {label}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={className}
      aria-disabled="true"
      title="Resume PDF not uploaded yet. Add public/Charanraj_Resume.pdf."
      onClick={() => {
        window.alert(
          'Resume PDF is not uploaded yet.\n\nAdd your PDF at: public/Charanraj_Resume.pdf\nIt will be served at: /Charanraj_Resume.pdf',
        );
      }}
    >
      {showIcon && <Download size={15} aria-hidden="true" />}
      {label}
    </button>
  );
}

type SocialRowProps = {
  variant?: 'icon' | 'pill';
};

export function SocialRow({ variant = 'icon' }: SocialRowProps) {
  const state = useResumeState();
  const items = [
    { label: 'GitHub', href: profile.github, icon: <Github size={16} aria-hidden="true" /> },
    { label: 'LinkedIn', href: profile.linkedin, icon: <Linkedin size={16} aria-hidden="true" /> },
    { label: 'Email', href: emailHref, icon: <Mail size={16} aria-hidden="true" /> },
  ];

  if (variant === 'pill') {
    return (
      <div className="contact-links">
        {items.map((item) => (
          <a key={item.label} className="btn" href={item.href} target="_blank" rel="noreferrer noopener">
            {item.icon}
            {item.label}
          </a>
        ))}
        {state === 'available' ? (
          <a className="btn" href={profile.resumePath} download="Charanraj_Resume.pdf">
            <Download size={16} aria-hidden="true" />
            Resume
          </a>
        ) : (
          <span className="btn" aria-disabled="true" title="Resume PDF not uploaded yet. Add public/Charanraj_Resume.pdf.">
            <Download size={16} aria-hidden="true" />
            Resume
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="icon-buttons">
      <a className="icon-btn" href={profile.github} target="_blank" rel="noreferrer noopener" aria-label={`GitHub profile of ${profile.name}`}>
        <Github size={16} aria-hidden="true" />
      </a>
      <a className="icon-btn" href={profile.linkedin} target="_blank" rel="noreferrer noopener" aria-label={`LinkedIn profile of ${profile.name}`}>
        <Linkedin size={16} aria-hidden="true" />
      </a>
      <a className="icon-btn" href={emailHref} target="_blank" rel="noreferrer noopener" aria-label={`Send an email to ${profile.email}`}>
        <Mail size={16} aria-hidden="true" />
      </a>
      {state === 'available' ? (
        <a className="icon-btn" href={profile.resumePath} download="Charanraj_Resume.pdf" aria-label="Download resume PDF">
          <ExternalLink size={16} aria-hidden="true" />
        </a>
      ) : (
        <span className="icon-btn" aria-hidden="true" style={{ opacity: 0.4 }}>
          <ExternalLink size={16} />
        </span>
      )}
    </div>
  );
}
