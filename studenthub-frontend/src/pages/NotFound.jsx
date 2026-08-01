import React from 'react';
import { Link } from 'react-router-dom';
import { Home, SearchX } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="app-container" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div className="glass-card animate-fade-in" style={{ maxWidth: '480px', width: '100%', textAlign: 'center', padding: '2.5rem' }}>
        <div style={{ width: '72px', height: '72px', margin: '0 auto 1.25rem', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(244, 63, 94, 0.1)', color: 'var(--accent-rose)' }}>
          <SearchX size={34} />
        </div>
        <h1 className="title" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Page Not Found</h1>
        <p className="subtitle" style={{ marginBottom: '1.5rem' }}>
          The page you’re looking for doesn’t exist or may have moved.
        </p>
        <Link to="/" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
          <Home size={16} /> Return to Dashboard
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
