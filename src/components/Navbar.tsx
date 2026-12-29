import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Mail } from 'lucide-react';
import AiroboLogo from './AiroboLogo';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const isHomeHero = location.pathname === '/' && !scrolled;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { name: 'HOME', path: '/' },
    { name: 'PROGRAMS', path: '/programs' },
    { name: 'ABOUT US', path: '/about' },
  ];

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''} ${isHomeHero ? 'on-hero' : ''}`}>
      <div className="navbar-inner container">
        <div className="navbar-left">
          <Link to="/" className="navbar-logo-link" aria-label="AIROBOSKILLS Home">
            <AiroboLogo
              size="md"
              textColor={isHomeHero ? '#FFFFFF' : 'var(--text-primary)'}
            />
          </Link>
        </div>

        <nav className="navbar-center-nav" aria-label="Main navigation">
          <ul>
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={
                    location.pathname === link.path ||
                    (link.path !== '/' && location.pathname.startsWith(link.path))
                      ? 'active'
                      : ''
                  }
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar-right">
          <a href="mailto:contact@airoboskills.com" className="navbar-email-link">
            <Mail size={13} />
            <span>contact@airoboskills.com</span>
          </a>

          <Link to="/book-a-demo" className="btn-navbar-cta">
            BOOK A DEMO
          </Link>
        </div>
      </div>
    </header>
  );
}
