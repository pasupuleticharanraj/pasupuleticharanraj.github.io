import { Github, Linkedin, Mail, Phone } from 'lucide-react';
import { emailHref, profile } from '../data/content';
import { BracketHeading } from './BracketHeading';
import { Reveal } from './Reveal';
import { SocialRow } from './Shared';

export function Contact() {
  return (
    <section className="section" id="contact" aria-labelledby="contact-heading">
      <BracketHeading id="contact-heading">Contact</BracketHeading>

      <Reveal>
        <div className="contact-box">
          <h3 className="contact-title">Let&apos;s Connect</h3>
          <p className="contact-sub">Feel free to reach out through any of these platforms</p>

          <SocialRow variant="pill" />

          <div className="contact-details">
            <a className="contact-detail" href={emailHref} target="_blank" rel="noreferrer noopener">
              <Mail size={14} aria-hidden="true" />
              <span>{profile.email}</span>
            </a>
            <a className="contact-detail" href={`tel:${profile.phoneHref}`}>
              <Phone size={14} aria-hidden="true" />
              <span>{profile.phone}</span>
            </a>
            <a
              className="contact-detail"
              href={profile.github}
              target="_blank"
              rel="noreferrer noopener"
            >
              <Github size={14} aria-hidden="true" />
              <span>github.com/charan32162</span>
            </a>
            <a
              className="contact-detail"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer noopener"
            >
              <Linkedin size={14} aria-hidden="true" />
              <span>linkedin.com/in/pasupuleti-charan</span>
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
