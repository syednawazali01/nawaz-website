import { heroContent } from '../data/hero-content';
import { focusCard } from '../data/portfolio';

export function Hero() {
  return (
    <section className="hero-section">
      <div className="hero">
        <div className="hero-content">
          <p className="eyebrow">{heroContent.eyebrow}</p>
          <h1>{heroContent.title}</h1>
          <p className="description">{heroContent.description}</p>

          <div className="hero-actions">
            <a className="button button-primary" href={heroContent.primaryAction.href}>
              {heroContent.primaryAction.label}
            </a>
            <a className="button button-secondary" href={heroContent.secondaryAction.href}>
              {heroContent.secondaryAction.label}
            </a>
          </div>
        </div>

        <aside className="hero-card">
          <span className="card-badge">{focusCard.eyebrow}</span>
          <h2>{focusCard.title}</h2>
          <p className="hero-card-description">{focusCard.description}</p>

          <ul className="stat-list">
            {focusCard.stats.map((stat) => (
              <li key={stat.label}>
                <strong>{stat.label}</strong>
                <span>{stat.value}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}