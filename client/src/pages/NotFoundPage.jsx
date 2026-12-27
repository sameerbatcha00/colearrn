import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const NotFoundPage = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: 24,
        background: 'var(--bg)',
      }}
    >
      <div
        style={{
          width: 68,
          height: 68,
          borderRadius: 20,
          background: 'var(--primary-soft)',
          color: 'var(--primary)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 20,
        }}
      >
        <Compass size={32} />
      </div>
      <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: 8 }}>404</h1>
      <p style={{ color: 'var(--text-secondary)', maxWidth: 380, marginBottom: 24 }}>
        The page you are looking for doesn&apos;t exist or has moved.
      </p>
      <Link to={isAuthenticated ? '/dashboard' : '/'} className="btn btn-primary">
        <ArrowLeft size={16} />
        Back to {isAuthenticated ? 'Dashboard' : 'Home'}
      </Link>
    </div>
  );
};

export default NotFoundPage;
