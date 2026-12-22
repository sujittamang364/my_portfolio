import { SKILLS } from '../data/portfolio';
import CreativeFocus from './CreativeFocus';
import ProjectsClockCard from './ProjectsClockCard';

export default function Sidebar({ onConnectClick, projectCount = '4+', onOpenCms }) {
  return (
    <aside className="sidebar-shell" aria-label="Designer profile and focus">
      <div className="vertical-role" aria-hidden="true">
        <span>Design Engineer</span>
      </div>

      <div className="sidebar-content">
        <div className="hero-block">
          <h1 className="hero-heading">
            Designing bold
            <br />
            ideas into digital
            <br />
            experiences.
          </h1>

          <p className="hero-bio">
            I&rsquo;m Sujit &mdash; a designer and aspiring design engineer passionate
            about branding, visual storytelling and the digital world.
          </p>

          <button
            type="button"
            className="cta-button"
            onClick={onConnectClick}
          >
            Let&rsquo;s Connect
          </button>
        </div>

        <section className="sidebar-section skills-section" aria-labelledby="skills-label">
          <h2 id="skills-label" className="skills-label">
            Skills
          </h2>

          <ul className="skills-list">
            {SKILLS.map((skill) => (
              <li className="skill-item" key={skill.name} title={skill.name}>
                <img
                  src={skill.icon}
                  alt={skill.alt}
                  className={`skill-icon${skill.rounded ? ' is-rounded' : ''}`}
                />
              </li>
            ))}
          </ul>
        </section>

        <CreativeFocus />

        <ProjectsClockCard projectCount={projectCount} onOpenCms={onOpenCms} />
      </div>
    </aside>
  );
}
