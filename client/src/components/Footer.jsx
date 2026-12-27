import { Link } from 'react-router-dom';
import BrandLogo from './BrandLogo';

const Footer = () => {
  return (
    <footer className="public-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <BrandLogo to="/" />
            <p className="footer-desc">
              CoLearn – AI-Enabled Peer-to-Peer Collaborative Learning Platform. Module 1 builds the
              structured student profile and skill foundation for future intelligent collaboration.
            </p>
          </div>

          <div className="footer-col">
            <h4>Navigation</h4>
            <div className="footer-links">
              <a href="#home">Home</a>
              <a href="#features">Features</a>
              <a href="#how-it-works">How It Works</a>
              <a href="#about">About CoLearn</a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Student Portal</h4>
            <div className="footer-links">
              <Link to="/register">Create Account</Link>
              <Link to="/login">Student Login</Link>
              <Link to="/dashboard">Dashboard</Link>
              <Link to="/skills/technical">Skill Management</Link>
            </div>
          </div>

          <div className="footer-col">
            <h4>Project Scope</h4>
            <div className="footer-links">
              <span style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                Module 1 (Active)
              </span>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                Student Profile & Skill Management
              </span>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                Final-Year Academic Project
              </span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} CoLearn Platform. All rights reserved.</span>
          <span>Built with React, Node.js, Express & MongoDB · Module 1</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
