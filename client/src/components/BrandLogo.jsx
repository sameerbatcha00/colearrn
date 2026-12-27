import { Link } from 'react-router-dom';

const BrandLogo = ({ to = '/', light = false }) => {
  return (
    <Link to={to} className="brand-logo" aria-label="CoLearn Home">
      <span
        className="brand-mark"
        style={
          light
            ? {
                background: 'rgba(255,255,255,0.2)',
                boxShadow: 'none',
                border: '1px solid rgba(255,255,255,0.35)',
              }
            : undefined
        }
      >
        <svg width="20" height="20" viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="7.5" stroke="#ffffff" strokeWidth="5.5" />
          <circle cx="42" cy="40" r="7.5" stroke="#ffffff" strokeWidth="5.5" />
          <path d="M29.5 29.5L36.5 34.5" stroke="#ffffff" strokeWidth="5.5" strokeLinecap="round" />
          <circle cx="43" cy="21" r="4.5" fill="#ffffff" fillOpacity="0.92" />
          <circle cx="21" cy="43" r="4.5" fill="#ffffff" fillOpacity="0.92" />
        </svg>
      </span>
      <span className="brand-text" style={light ? { color: '#ffffff' } : undefined}>
        Co{light ? 'Learn' : <span>Learn</span>}
      </span>
    </Link>
  );
};

export default BrandLogo;
