import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon, Mail } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import AiroboLogo from './AiroboLogo';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { mode, toggleMode } = useTheme();

  const isHomeHero = location.pathname === '/' && !scrolled;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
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
          <button
            className="navbar-burger"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>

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

          <button
            className="theme-toggle-btn"
            onClick={toggleMode}
            title={mode === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
            aria-label="Toggle Light / Dark Mode"
          >
            {mode === 'light' ? <Moon size={14} /> : <Sun size={14} />}
          </button>

          <Link to="/book-a-demo" className="btn-navbar-cta">
            BOOK A DEMO
          </Link>
        </div>
      </div>

      {/* Full-Screen Industrial Drawer Menu */}
      <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
        <nav>
          <ul>
            {navLinks.map((link, idx) => (
              <li key={link.path}>
                <Link to={link.path}>
                  <span className="drawer-idx">0{idx + 1}</span>
                  <span>{link.name}</span>
                </Link>
              </li>
            ))}
            <li>
              <Link to="/projects">
                <span className="drawer-idx">04</span>
                <span>PROJECTS</span>
              </Link>
            </li>
            <li>
              <Link to="/events">
                <span className="drawer-idx">05</span>
                <span>EVENTS</span>
              </Link>
            </li>
            <li>
              <Link to="/contact">
                <span className="drawer-idx">06</span>
                <span>CONTACT</span>
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
