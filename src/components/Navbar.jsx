const NAV_ITEMS = [
  { id: 'home', label: 'HOME' },
  { id: 'contact', label: 'CONTACT' },
  { id: 'about', label: 'ABOUT ME' },
];

export default function Navbar({ activeSection, onNavigate }) {
  return (
    <header className="site-header">
      <a
        href="#top"
        className="brand-mark"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('home');
        }}
      >
        SUJIT
      </a>

      <nav className="site-nav" aria-label="Primary navigation">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`nav-link${activeSection === item.id ? ' is-active' : ''}`}
            onClick={() => onNavigate(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </header>
  );
}
