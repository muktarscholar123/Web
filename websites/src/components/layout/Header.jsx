import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Wheat, X } from 'lucide-react';
import PageContainer from './PageContainer';
import Button from '../common/Button';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Our Services' },
  { to: '/commodities', label: 'Commodities' },
  { to: '/contact', label: 'Contact Us' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const menuBtnRef = useRef(null);

  // Close mobile menu when route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Close mobile menu on Escape key
  useEffect(() => {
    if (!menuOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <PageContainer className="site-header__inner">
        <Link to="/" className="brand-mark" aria-label="MUKSAFAL Agric and Trading home">
          <span className="brand-mark__icon" aria-hidden="true">
            <Wheat size={22} />
          </span>
          <span className="brand-mark__text">
            <span className="brand-mark__name">MUKSAFAL</span>
            <span className="brand-mark__sub">Agric &amp; Trading</span>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          <ul className="desktop-nav__list">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    [
                      'desktop-nav__link',
                      isActive ? 'desktop-nav__link--active' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-cta">
          <Button to="/request-a-quote" variant="primary" size="small">
            Request a Quote
          </Button>
        </div>

        <button
          ref={menuBtnRef}
          type="button"
          className="mobile-menu-btn"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </PageContainer>

      {menuOpen ? (
        <nav
          id="mobile-navigation"
          className="mobile-drawer"
          aria-label="Mobile navigation"
        >
          <PageContainer>
            <ul className="mobile-drawer__list">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      [
                        'mobile-drawer__link',
                        isActive ? 'mobile-drawer__link--active' : '',
                      ]
                        .filter(Boolean)
                        .join(' ')
                    }
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <Button
              to="/request-a-quote"
              variant="primary"
              size="medium"
              fullWidth
              onClick={() => setMenuOpen(false)}
            >
              Request a Quote
            </Button>
          </PageContainer>
        </nav>
      ) : null}
    </header>
  );
}
