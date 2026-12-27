const LoadingSpinner = ({ fullscreen = false, size = 'md', label = '' }) => {
  if (size === 'sm') {
    return <span className="spinner sm white" aria-hidden="true" />;
  }

  return (
    <div className={`spinner-wrapper ${fullscreen ? 'fullscreen' : ''}`} role="status">
      <div className="spinner" />
      {label && <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{label}</span>}
    </div>
  );
};

export default LoadingSpinner;
