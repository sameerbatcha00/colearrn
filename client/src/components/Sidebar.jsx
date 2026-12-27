import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  User,
  Code2,
  Compass,
  UserPen,
  Settings,
  LogOut,
  X,
  ChevronRight,
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import Avatar from './Avatar';

const Sidebar = ({ student, isOpen, onClose, onLogout }) => {
  const location = useLocation();
  const isSkillsActive = location.pathname.startsWith('/skills');

  const handleLinkClick = () => {
    if (window.innerWidth <= 960) onClose();
  };

  return (
    <>
      {isOpen && <div className="sidebar-backdrop" onClick={onClose} aria-hidden="true" />}

      <aside className={`sidebar ${isOpen ? 'open' : ''}`} aria-label="Dashboard navigation">
        <div className="sidebar-header">
          <BrandLogo to="/dashboard" />
          <button
            type="button"
            className="btn-icon topbar-menu-btn"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        <div className="sidebar-module-tag">
          <span>Module 1 · Active</span>
          <span>Profile & Skills</span>
        </div>

        <nav className="sidebar-nav">
          <NavLink
            to="/dashboard"
            onClick={handleLinkClick}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <LayoutDashboard size={18} />
            Dashboard
          </NavLink>

          <NavLink
            to="/profile"
            end
            onClick={handleLinkClick}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <User size={18} />
            My Profile
          </NavLink>

          <NavLink
            to="/skills/technical"
            onClick={handleLinkClick}
            className={`sidebar-link ${isSkillsActive ? 'active' : ''}`}
          >
            <Code2 size={18} />
            My Skills
          </NavLink>

          <div className="sidebar-subnav">
            <NavLink
              to="/skills/technical"
              onClick={handleLinkClick}
              className={({ isActive }) => `sidebar-sublink ${isActive ? 'active' : ''}`}
            >
              <span>Technical Skills</span>
              <span className="badge badge-neutral" style={{ padding: '2px 7px', fontSize: '0.7rem' }}>
                {student?.technicalSkills?.length || 0}
              </span>
            </NavLink>
            <NavLink
              to="/skills/non-technical"
              onClick={handleLinkClick}
              className={({ isActive }) => `sidebar-sublink ${isActive ? 'active' : ''}`}
            >
              <span>Non-Technical</span>
              <span className="badge badge-neutral" style={{ padding: '2px 7px', fontSize: '0.7rem' }}>
                {student?.nonTechnicalSkills?.length || 0}
              </span>
            </NavLink>
          </div>

          <NavLink
            to="/interests"
            onClick={handleLinkClick}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <Compass size={18} />
            Learning Interests
          </NavLink>

          <NavLink
            to="/profile/edit"
            onClick={handleLinkClick}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <UserPen size={18} />
            Edit Profile
          </NavLink>

          <NavLink
            to="/settings"
            onClick={handleLinkClick}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <Settings size={18} />
            Settings
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <NavLink
            to="/profile"
            onClick={handleLinkClick}
            className="sidebar-user-mini"
            title="View your profile"
          >
            <Avatar src={student?.profilePicture} name={student?.name} size={36} />
            <div className="sidebar-user-info">
              <div className="sidebar-user-name">{student?.name || 'Student'}</div>
              <div className="sidebar-user-meta">{student?.registerNumber || ''}</div>
            </div>
            <ChevronRight size={14} style={{ color: 'var(--text-muted)' }} />
          </NavLink>

          <button
            type="button"
            className="sidebar-link"
            style={{ color: 'var(--danger)' }}
            onClick={onLogout}
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
