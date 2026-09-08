import { useState } from 'react';

function BrandMark() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="23" fill="#17130f" stroke="#f5b300" strokeWidth="1.5" />
      <path d="M24 10c-6 4-10 9-10 16 0 5 3 8 5 8 1.5 0 2-1.5 2-3-1-1-2-3-2-6 0-5 3-9 5-9s5 4 5 9c0 3-1 5-2 6 0 1.5 0.5 3 2 3 2 0 5-3 5-8 0-7-4-12-10-16z" fill="#f5b300" />
    </svg>
  );
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { href: '#products', label: 'Products' },
    { href: '#services', label: 'Services' },
    { href: '#gallery', label: 'Gallery' },
    { href: '#about', label: 'About' },
    { href: '#testimonials', label: 'Experience' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <header className="site">
      <div className="nav">
        <a href="#top" className="brand" aria-label="Exulted Eagles home">
          <BrandMark />
          <span className="brand-text">
            <b>EXULTED EAGLES</b>
            <span>Solar &amp; Power Systems</span>
          </span>
        </a>

        <ul className={`links ${menuOpen ? 'open' : ''}`}>
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setMenuOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <a href="tel:+2348094285907" className="btn btn-ghost-dark">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            0809 428 5907
          </a>
          <a href="#quote" className="btn btn-sun">Get a Quote</a>
          <button
            type="button"
            className="menu-toggle"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
