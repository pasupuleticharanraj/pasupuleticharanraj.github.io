import { marqueeRows, skillGroups } from '../data/content';
import { BracketHeading } from './BracketHeading';
import { Reveal } from './Reveal';
import { TechIcon } from './TechIcon';

function MarqueeRow({ items, reverse = false }: { items: typeof marqueeRows[number]; reverse?: boolean }) {
  const repeated = [...items, ...items, ...items];

  return (
    <div className="skills-marquee">
      <div className={`marquee-track ${reverse ? 'reverse' : ''}`}>
        {repeated.map((skill, index) => (
          <span className="skill-pill" key={`${skill.name}-${index}`} aria-hidden={index >= items.length}>
            <TechIcon icon={skill.icon} lucide={skill.lucide} size={24} />
            <span className="skill-name">{skill.name}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-heading">
      <BracketHeading id="skills-heading">My Skills</BracketHeading>

      <MarqueeRow items={marqueeRows[0]} />
      <MarqueeRow items={marqueeRows[1]} reverse />

      <Reveal>
        <div className="skill-grid">
          {skillGroups.map((group) => (
            <div className="skill-group" key={group.title}>
              <h3 className="skill-group-title">{group.title}</h3>
              <ul className="skill-group-items">
                {group.items.map((skill) => (
                  <li className="chip" key={skill.name}>
                    <TechIcon icon={skill.icon} lucide={skill.lucide} size={12} />
                    {skill.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
