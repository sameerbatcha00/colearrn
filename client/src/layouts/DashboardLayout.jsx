import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, Search, Bell, Sun, Moon, CheckCheck } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import Sidebar from '../components/Sidebar';
import Avatar from '../components/Avatar';
import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../hooks/useTheme';
import { useToast } from '../hooks/useToast';
import { studentService } from '../services/studentService';
import { formatRelativeTime } from '../utils/formatters';

const DashboardLayout = ({ children }) => {
  const { student, logout, updateStudentState } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const toast = useToast();
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const notifRef = useRef(null);

  const notifications = student?.notifications || [];
  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    toast.info('You have been securely logged out.', 'Signed Out');
    navigate('/login');
  };

  const handleMarkAllRead = async () => {
    try {
      const data = await studentService.markNotificationsRead();
      updateStudentState(data.student);
      toast.success('All notifications marked as read.');
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleQuickSearch = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    navigate(`/skills/technical?q=${encodeURIComponent(q)}`);
    setSearchQuery('');
  };

  const firstName = student?.name ? student.name.split(' ')[0] : 'Student';

  return (
    <div className="dashboard-shell">
      <Sidebar
        student={student}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onLogout={handleLogout}
      />

      <div className="dashboard-main">
        <header className="topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="btn-icon bordered topbar-menu-btn"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={19} />
            </button>
            <div className="topbar-welcome">
              <span>Hello,</span> {firstName}
            </div>
          </div>

          <div className="topbar-right">
            <form onSubmit={handleQuickSearch} className="topbar-search">
              <Search size={15} className="topbar-search-icon" />
              <input
                type="search"
                placeholder="Search your skills..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search your skills"
              />
            </form>

            <button
              type="button"
              className="btn-icon bordered"
              onClick={toggleTheme}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            <div style={{ position: 'relative' }} ref={notifRef}>
              <button
                type="button"
                className="btn-icon bordered notification-btn"
                onClick={() => setNotifOpen((prev) => !prev)}
                aria-label="Notifications"
              >
                <Bell size={17} />
                {unreadCount > 0 && <span className="notification-dot" />}
              </button>

              <AnimatePresence>
                {notifOpen && (
                  <motion.div
                    className="notification-dropdown"
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    transition={{ duration: 0.16 }}
                  >
                    <div className="notification-header">
                      <span>Notifications ({unreadCount} unread)</span>
                      {unreadCount > 0 && (
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          style={{ padding: '4px 8px', fontSize: '0.75rem' }}
                          onClick={handleMarkAllRead}
                        >
                          <CheckCheck size={14} />
                          Mark read
                        </button>
                      )}
                    </div>
                    <div className="notification-list">
                      {notifications.length === 0 ? (
                        <div style={{ padding: 24, textAlign: 'center', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                          You are all caught up!
                        </div>
                      ) : (
                        notifications.map((n, idx) => (
                          <div key={n._id || idx} className={`notification-item ${n.read ? '' : 'unread'}`}>
                            <div style={{ flex: 1 }}>
                              <div className="notification-item-title">{n.title}</div>
                              <div className="notification-item-msg">{n.message}</div>
                              <div className="notification-item-time">{formatRelativeTime(n.createdAt)}</div>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link to="/profile" className="topbar-avatar-link" title="My Profile">
              <Avatar src={student?.profilePicture} name={student?.name} size={36} />
            </Link>
          </div>
        </header>

        <main className="dashboard-content">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
