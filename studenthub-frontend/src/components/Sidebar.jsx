import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Search,
  UserPlus,
  LogOut,
  GraduationCap,
  ShieldCheck,
  Menu,
  X
} from 'lucide-react';
import { authService } from '../services/api';
import useIsMobile from '../hooks/useIsMobile';

const Sidebar = () => {
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const [open, setOpen] = useState(false);
  const user = authService.getCurrentUser() || { firstName: 'System', lastName: 'Admin', role: 'ADMIN' };

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
    { name: 'Students Directory', path: '/students', icon: <Users size={20} /> },
    { name: 'Search & Filters', path: '/search', icon: <Search size={20} /> },
    { name: 'Add Student', path: '/add-student', icon: <UserPlus size={20} /> }
  ];

  const renderNav = () => (
    <nav className="flex-1 p-4 flex flex-col gap-2" style={{ overflowY: 'auto' }}>
      {navItems.map((item) => (
        <NavLink
          key={item.name}
          to={item.path}
          onClick={() => setOpen(false)}
          className={({ isActive }) => `nav-link ${isActive ? 'active-nav-link' : 'inactive-nav-link'}`}
          style={({ isActive }) => (isActive ? { background: 'rgba(99, 102, 241, 0.12)', color: 'var(--primary)', borderLeft: '4px solid var(--primary)' } : { color: 'var(--text-secondary)' })}
        >
          {item.icon}
          {item.name}
        </NavLink>
      ))}
    </nav>
  );

  return (
    <>
      {isMobile && (
        <button className="mobile-menu-toggle" onClick={() => setOpen((prev) => !prev)} aria-label="Toggle navigation">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      )}

      {isMobile ? (
        <div className={`mobile-sidebar ${open ? 'open' : ''}`}>
          <div className="flex items-center gap-3 p-6" style={{ borderBottom: '1px solid var(--border-color)', height: '70px' }}>
            <GraduationCap style={{ color: 'var(--primary)', width: '32px', height: '32px' }} />
            <span className="title" style={{ fontSize: '1.25rem', background: 'linear-gradient(to right, var(--primary), var(--accent-cyan))', WebkitBackgroundClip: 'text', color: 'transparent' }}>
              StudentHub
            </span>
          </div>
          {renderNav()}
          <div className="p-4" style={{ borderTop: '1px solid var(--border-color)', background: 'var(--bg-secondary)' }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="rounded-full flex items-center justify-center font-bold" style={{ width: '40px', height: '40px', background: 'rgba(99, 102, 241, 0.2)', color: 'var(--primary)', border: '1px solid rgba(99,102,241,0.3)' }}>
                {user.firstName[0]}{user.lastName[0]}
              </div>
              <div style={{ overflow: 'hidden' }}>
                <h4 className="text-sm font-semibold" style={{ color: 'var(--text-primary)', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
                  {user.firstName} {user.lastName}
                </h4>
                <span className="text-xs font-bold uppercase flex items-center gap-1" style={{ color: 'var(--primary)' }}>
                  <ShieldCheck size={14} />
                  {user.role}
                </span>
              </div>
            </div>
            <button onClick={handleLogout} className="btn btn-secondary w-full flex items-center justify-center gap-2">
              <LogOut size={16} />
              Logout
            </button>
          </div>
        </div>
      ) : (
        <aside className="sidebar">
          <div className="flex items-center gap-3 p-6" style={{ borderBottom: '1px solid var(--border-color)', height: '70px' }}>
            <GraduationCap style={{ color: 'var(--primary)', width: '32px', height: '32px' }} />
            <span className="title" style={{ fontSize: '1.25rem', background: 'linear-gradient(to right, var(--primary), var(--accent-cyan))', WebkitBackgroundClip: 'text', color: 'transparent' }}>
              StudentHub
            </span>
          </div>
          {renderNav()}
          <div className="p-4" style={{ borderTop: '1px solid var(--border-color)', background: 'var(--bg-secondary)' }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="rounded-full flex items-center justify-center font-bold" style={{ width: '40px', height: '40px', background: 'rgba(99, 102, 241, 0.2)', color: 'var(--primary)', border: '1px solid rgba(99,102,241,0.3)' }}>
                {user.firstName[0]}{user.lastName[0]}
              </div>
              <div style={{ overflow: 'hidden' }}>
                <h4 className="text-sm font-semibold" style={{ color: 'var(--text-primary)', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
                  {user.firstName} {user.lastName}
                </h4>
                <span className="text-xs font-bold uppercase flex items-center gap-1" style={{ color: 'var(--primary)' }}>
                  <ShieldCheck size={14} />
                  {user.role}
                </span>
              </div>
            </div>
            <button onClick={handleLogout} className="btn btn-secondary w-full flex items-center justify-center gap-2">
              <LogOut size={16} />
              Logout
            </button>
          </div>
        </aside>
      )}
    </>
  );
};

export default Sidebar;

