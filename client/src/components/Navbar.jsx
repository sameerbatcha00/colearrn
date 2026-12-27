import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import BrandLogo from './BrandLogo';
import { useTheme } from '../hooks/useTheme';
import { useAuth } from '../hooks/useAuth';

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSectionLink = (e, hash) => {
    e.preventDefault();
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    const el = document.querySelector(hash);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="public-navbar">
      <div className="container public-navbar-inner">
        <BrandLogo to="/" />

        <nav className="public-nav-links" aria-label="Primary Navigation">
          <a href="#home" onClick={(e) => handleSectionLink(e, '#home')} className="public-nav-link">
            Home
          </a>
          <a href="#about" onClick={(e) => handleSectionLink(e, '#about')} className="public-nav-link">
            About
          </a>
          <a
            href="#features"
            onClick={(e) => handleSectionLink(e, '#features')}
            className="public-nav-link"
          >
            Features
          </a>
          <a
            href="#how-it-works"
            onClick={(e) => handleSectionLink(e, '#how-it-works')}
            className="public-nav-link"
          >
            How It Works
          </a>
        </nav>

        <div className="public-nav-actions">
          <button
            type="button"
            className="btn-icon bordered"
            onClick={toggleTheme}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          {isAuthenticated ? (
            <Link to="/dashboard" className="btn btn-primary btn-sm">
              Go to Dashboard
              <ArrowRight size={15} />
            </Link>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost btn-sm">
                Login
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                Get Started
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="btn-icon bordered mobile-menu-btn"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-nav-drawer"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18 }}
          >
            <a href="#home" onClick={(e) => handleSectionLink(e, '#home')} className="public-nav-link">
              Home
            </a>
            <a href="#about" onClick={(e) => handleSectionLink(e, '#about')} className="public-nav-link">
              About
            </a>
            <a
              href="#features"
              onClick={(e) => handleSectionLink(e, '#features')}
              className="public-nav-link"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              onClick={(e) => handleSectionLink(e, '#how-it-works')}
              className="public-nav-link"
            >
              How It Works
            </a>
            <div style={{ display: 'flex', gap: 10, paddingTop: 10, borderTop: '1px solid var(--border)' }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={toggleTheme}
                style={{ flex: '0 0 auto' }}
              >
                {isDark ? <Sun size={15} /> : <Moon size={15} />}
              </button>
              {isAuthenticated ? (
                <Link
                  to="/dashboard"
                  className="btn btn-primary btn-sm"
                  style={{ flex: 1 }}
                  onClick={() => setMobileOpen(false)}
                >
                  Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="btn btn-secondary btn-sm"
                    style={{ flex: 1 }}
                    onClick={() => setMobileOpen(false)}
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="btn btn-primary btn-sm"
                    style={{ flex: 1 }}
                    onClick={() => setMobileOpen(false)}
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
