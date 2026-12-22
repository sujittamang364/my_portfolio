import { useEffect, useState } from 'react';

function getNepalTimeParts(now) {
  const timeFormatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kathmandu',
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });

  const weekdayFormatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kathmandu',
    weekday: 'long',
  });

  const dateFormatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kathmandu',
    month: 'long',
    day: 'numeric',
  });

  return {
    time: timeFormatter.format(now),
    dateLine: `${weekdayFormatter.format(now)}, ${dateFormatter.format(now)},`,
  };
}

export default function ProjectsClockCard({ projectCount = '4+', onOpenCms }) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const { time, dateLine } = getNepalTimeParts(now);

  return (
    <section className="sidebar-section" aria-labelledby="projects-label">
      <div className="projects-label-row">
        <h2 id="projects-label" className="micro-label">
          PROJECTS
        </h2>
        {onOpenCms && (
          <button
            type="button"
            className="cms-trigger-btn"
            onClick={onOpenCms}
            title="Manage projects (CMS) — or press Ctrl/Cmd + Shift + A"
            aria-label="Open Projects CMS"
          >
            <svg width="11" height="11" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M11.5 2L14 4.5L5.5 13H3V10.5L11.5 2Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
            <span>CMS</span>
          </button>
        )}
      </div>

      <div className="projects-card">
        <div className="projects-stat">
          <img
            src="/assets/icons/projects.svg"
            alt=""
            className="projects-stat-icon"
            aria-hidden="true"
          />
          <span className="projects-stat-count">{projectCount}</span>
        </div>

        <div className="projects-clock" aria-live="off">
          <div className="clock-time">{time}</div>
          <div className="clock-date">{dateLine}</div>
          <div className="clock-zone">Nepal Time &bull; +0545</div>
        </div>
      </div>
    </section>
  );
}
