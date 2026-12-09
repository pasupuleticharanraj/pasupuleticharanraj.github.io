import { journey } from '../data/content';
import { BracketHeading } from './BracketHeading';
import { Reveal } from './Reveal';

export function Journey() {
  return (
    <section className="section" id="journey" aria-labelledby="journey-heading">
      <BracketHeading id="journey-heading">Development Journey</BracketHeading>

      <p className="disclaimer">
        This is project work, not employment. I have no professional experience or internships to list. Each stage
        below comes from the three projects shown above.
      </p>

      <Reveal>
        <div className="timeline">
          {journey.map((item) => (
            <div className={`timeline-item ${item.active ? 'is-active' : ''}`} key={item.title}>
              <span className="timeline-dot" aria-hidden="true" />
              <div className="timeline-head">
                <h3 className="timeline-title">{item.title}</h3>
                <span className="timeline-period">{item.period}</span>
              </div>
              <p className="timeline-context">{item.context}</p>
              <ul className="timeline-points">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
