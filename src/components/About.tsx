import { aboutContent } from '../data/portfolio';

export function About() {
  return (
    <section id="about" className="about-section">
      <div className="section-heading">
        <p className="eyebrow">{aboutContent.eyebrow}</p>
        <h2>{aboutContent.title}</h2>
      </div>

      <div className="about-content">
        <p>{aboutContent.summary}</p>

        <div className="north-star">
          <span>{aboutContent.northStarLabel}</span>
          <p>{aboutContent.northStarText}</p>
        </div>
      </div>
    </section>
  );
}