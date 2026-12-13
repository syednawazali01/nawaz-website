import { NavLink } from './data/links';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';
import './styles.css';

function App() {
  return (
    <main id="hero" className="page-shell">
      <header className="site-header">
        <a className="brand" href="#hero">
          <span className="mark">N</span>
          <span>Nawaz Net</span>
        </a>
        <nav className="site-nav" aria-label="Primary navigation">
          {NavLink.map((link) => (
            <a key={link.href} href={link.href}>{link.label}</a>
          ))}
        </nav>
      </header>

      <Hero />
      <Projects />
      <About />
      <Skills />
      <Contact />
    </main>
  );
}

export default App;