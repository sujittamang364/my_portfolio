import { useEffect, useState } from 'react';
import { CREATIVE_FOCUS_ITEMS, ENGINEERING_TOOLS, SKILLS } from '../data/portfolio';

function ModalShell({ title, onClose, children, wide = false }) {
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className={`modal-panel${wide ? ' is-wide' : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h3 className="modal-title">{title}</h3>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            &times;
          </button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}

export function ContactModal({ onClose }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <ModalShell title="Let’s Connect" onClose={onClose}>
      {submitted ? (
        <div className="contact-success">
          <p className="contact-success-title">Message ready!</p>
          <p className="contact-success-copy">
            Thanks, {name}. Your note has been captured locally for this preview.
            Connect your email service or mailto endpoint to receive submissions live.
          </p>
          <button type="button" className="cta-button" onClick={onClose}>
            Back to Portfolio
          </button>
        </div>
      ) : (
        <form className="contact-form" onSubmit={handleSubmit}>
          <p className="modal-copy">
            Have a branding, packaging, or web design project in mind? Send a quick
            note and let&rsquo;s build something memorable.
          </p>

          <label className="form-field">
            <span>Name</span>
            <input
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </label>

          <label className="form-field">
            <span>Email</span>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>

          <label className="form-field">
            <span>Project Details</span>
            <textarea
              rows="4"
              placeholder="Tell me about your idea, timeline, and goals..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
          </label>

          <button type="submit" className="cta-button modal-submit">
            Send Message
          </button>
        </form>
      )}
    </ModalShell>
  );
}

export function AboutModal({ onClose, onConnectClick }) {
  return (
    <ModalShell title="About Me" onClose={onClose}>
      <p className="modal-copy">
        I&rsquo;m <strong>Sujit</strong> &mdash; a designer and aspiring design engineer
        based in Nepal (+0545). I focus on turning bold ideas into clean visual
        identities, expressive packaging, and modern interactive web experiences.
      </p>

      <div className="about-grid">
        {CREATIVE_FOCUS_ITEMS.map((item) => (
          <div className="about-focus-tile" key={item.id}>
            <img src={item.icon} alt="" className="about-focus-icon" aria-hidden="true" />
            <div>
              <div className="about-focus-title">{item.label}</div>
              <p className="about-focus-desc">{item.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="about-tools">
        <span className="micro-label">DESIGN &amp; ENGINEERING STACK</span>
        <div className="about-tools-row">
          {[...SKILLS, ...ENGINEERING_TOOLS].map((tool) => (
            <span className="tool-chip" key={tool.name}>
              <img
                src={tool.icon}
                alt=""
                className={`tool-chip-icon${tool.rounded ? ' is-rounded' : ''}`}
                aria-hidden="true"
              />
              {tool.name}
            </span>
          ))}
        </div>
      </div>

      <button
        type="button"
        className="cta-button"
        onClick={() => {
          onClose();
          onConnectClick();
        }}
      >
        Let&rsquo;s Connect
      </button>
    </ModalShell>
  );
}

export function ProjectModal({ project, onClose }) {
  const points = Array.isArray(project.points) && project.points.length > 0
    ? project.points
    : Array.isArray(project.deliverables)
      ? project.deliverables
      : [];

  return (
    <ModalShell title={`${project.title} • ${project.category}`} onClose={onClose} wide>
      <div className="project-modal-preview">
        <img src={project.image} alt={project.alt} className="project-modal-img" />
      </div>

      <div className="project-modal-meta">
        <time className="project-date">{project.date}</time>
        {project.summary && <p className="modal-copy">{project.summary}</p>}
        {points.length > 0 && (
          <div className="deliverables-row">
            {points.map((item, idx) => (
              <span key={`${project.id}-del-${idx}`} className="deliverable-chip">
                {item}
              </span>
            ))}
          </div>
        )}
      </div>
    </ModalShell>
  );
}
