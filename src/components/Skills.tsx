import { skillsSection } from '../data/portfolio';

export function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="section-heading">
        <p className="eyebrow">{skillsSection.eyebrow}</p>
        <h2>{skillsSection.title}</h2>
      </div>

      <div className="skills-grid">
        <article className="skill-panel">
          <span className="panel-label">Core Focus</span>
          <ul className="skill-list">
            {skillsSection.skills.map((skill, index) => (
              <li className="skill-node" key={skill}>
                <span className="skill-index">{String(index + 1).padStart(2, '0')}</span>
                <span>{skill}</span>
              </li>
            ))}
          </ul>
        </article>

        <article className="skill-panel journal-panel">
          <span className="panel-label">{skillsSection.journeyLabel}</span>
          <ul className="journey-list">
            {skillsSection.journey.map((entry, index) => (
              <li className="journey-node" key={entry}>
                <span className="journey-index">{String(index + 1).padStart(2, '0')}</span>
                <span>{entry}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}