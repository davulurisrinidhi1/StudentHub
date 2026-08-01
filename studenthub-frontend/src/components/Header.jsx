import React from 'react';
import { Calendar, Moon, Sun, BellRing } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Header = ({ title }) => {
  const { isDarkMode, toggleTheme } = useTheme();

  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <header className="header">
      <div>
        <p className="text-xs" style={{ color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.18em', marginBottom: '0.25rem' }}>Student administration</p>
        <h1 className="title">{title}</h1>
      </div>

      <div className="flex items-center gap-3 flex-wrap justify-end">
        <div className="badge badge-emerald flex items-center gap-2" style={{ padding: '4px 12px' }}>
          <span className="rounded-full" style={{ background: 'var(--accent-emerald)', width: '8px', height: '8px', display: 'inline-block' }}></span>
          <span>SERVER SECURE</span>
        </div>

        <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
          <Calendar size={16} style={{ color: 'var(--primary)' }} />
          <span>{currentDate}</span>
        </div>

        <button className="icon-button" aria-label="Notifications" style={{ position: 'relative' }}>
          <BellRing size={18} />
        </button>

        <button onClick={toggleTheme} className="icon-button" aria-label="Toggle theme">
          {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </header>
  );
};

export default Header;

