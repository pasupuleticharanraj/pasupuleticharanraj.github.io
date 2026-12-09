import { Award, GraduationCap } from 'lucide-react';
import { certifications, education } from '../data/content';
import { BracketHeading } from './BracketHeading';
import { Reveal } from './Reveal';

export function Education() {
  return (
    <section className="section" id="education" aria-labelledby="education-heading">
      <BracketHeading id="education-heading">Education</BracketHeading>

      <Reveal>
        <div className="edu-list">
          {education.map((item) => (
            <article className="edu-card" key={item.institution}>
              <div className="edu-main">
                <span className="edu-icon" aria-hidden="true">
                  <GraduationCap size={16} />
                </span>
                <div>
                  <h3 className="edu-degree">{item.degree}</h3>
                  <p className="edu-institution">{item.institution}</p>
                  <p className="edu-level">{item.level}</p>
                </div>
              </div>
              <div className="edu-score">
                <span className="edu-score-value">{item.score}</span>
                <span className="edu-period">{item.period}</span>
              </div>
            </article>
          ))}
        </div>
      </Reveal>

      <BracketHeading as="h3">Certifications</BracketHeading>

      <Reveal>
        <div className="cert-grid">
          {certifications.map((cert) => (
            <article className="cert-card" key={cert.name}>
              <span className="cert-badge" aria-hidden="true">
                <Award size={18} />
              </span>
              <div>
                <h4 className="cert-name">{cert.name}</h4>
                <p className="cert-detail">
                  {cert.detail} · {cert.issuer}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
