import { CREATIVE_FOCUS_ITEMS } from '../data/portfolio';

export default function CreativeFocus() {
  // Duplicate items for a seamless vertical infinite loop.
  const loopItems = [...CREATIVE_FOCUS_ITEMS, ...CREATIVE_FOCUS_ITEMS];

  return (
    <section className="sidebar-section" aria-labelledby="creative-focus-label">
      <h2 id="creative-focus-label" className="micro-label">
        MY CREATIVE FOCUS
      </h2>

      <div className="focus-card" aria-label="Creative focus areas">
        <div className="focus-track">
          {loopItems.map((item, index) => (
            <div className="focus-item" key={`${item.id}-${index}`}>
              <span className="focus-icon-wrap" aria-hidden="true">
                <img src={item.icon} alt="" className="focus-icon" />
              </span>
              <span className="focus-text">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
