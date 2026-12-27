import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sun, Moon, Lock, Trash2, ShieldAlert } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import ConfirmModal from '../components/ConfirmModal';
import LoadingSpinner from '../components/LoadingSpinner';
import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../hooks/useTheme';
import { useToast } from '../hooks/useToast';
import { authService } from '../services/authService';
import { studentService } from '../services/studentService';

const SettingsPage = () => {
  const { student, updateStudentState, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const toast = useToast();
  const navigate = useNavigate();

  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [changingPw, setChangingPw] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deletingAccount, setDeletingAccount] = useState(false);

  const emailNotifs = student?.preferences?.emailNotifications ?? true;
  const visibility = student?.preferences?.profileVisibility ?? 'college';

  const handleTogglePreference = async (key, value) => {
    try {
      const data = await studentService.updateProfile({
        preferences: { ...student?.preferences, [key]: value },
      });
      updateStudentState(data.student);
      toast.success('Preference updated.');
    } catch (error) {
      toast.error(error.message || 'Could not save preference.');
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (!passwords.currentPassword || !passwords.newPassword) {
      toast.error('Please fill in all password fields.');
      return;
    }
    if (passwords.newPassword.length < 6) {
      toast.error('New password must be at least 6 characters.');
      return;
    }
    if (passwords.newPassword !== passwords.confirmPassword) {
      toast.error('New passwords do not match.');
      return;
    }

    setChangingPw(true);
    try {
      const data = await authService.changePassword(passwords);
      toast.success(data.message);
      setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (error) {
      toast.error(error.message || 'Could not update password.');
    } finally {
      setChangingPw(false);
    }
  };

  const handleDeleteAccount = async () => {
    setDeletingAccount(true);
    try {
      await studentService.deleteProfile();
      logout();
      toast.info('Your student profile has been permanently deleted.', 'Account Deleted');
      navigate('/');
    } catch (error) {
      toast.error(error.message || 'Failed to delete account.');
    } finally {
      setDeletingAccount(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="page-header">
        <div>
          <h1>Settings</h1>
          <p>Manage your appearance, privacy preferences, and account security.</p>
        </div>
      </div>

      <div className="settings-stack">
        {/* Appearance & Preferences */}
        <section className="card card-padded">
          <h2 className="section-card-title" style={{ marginBottom: 4 }}>
            Appearance &amp; Preferences
          </h2>
          <p className="section-card-sub" style={{ marginBottom: 12 }}>
            Customize how CoLearn looks and behaves on your device.
          </p>

          <div className="settings-row">
            <div>
              <h4 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {isDark ? <Moon size={16} /> : <Sun size={16} />}
                Dark Mode
              </h4>
              <p>Switch between the default light theme and a low-glare dark interface.</p>
            </div>
            <button
              type="button"
              className={`toggle-switch ${isDark ? 'on' : ''}`}
              onClick={toggleTheme}
              role="switch"
              aria-checked={isDark}
              aria-label="Toggle dark mode"
            >
              <span className="toggle-thumb" />
            </button>
          </div>

          <div className="settings-row">
            <div>
              <h4>Profile Activity Notifications</h4>
              <p>Receive notifications inside CoLearn when milestones are reached.</p>
            </div>
            <button
              type="button"
              className={`toggle-switch ${emailNotifs ? 'on' : ''}`}
              onClick={() => handleTogglePreference('emailNotifications', !emailNotifs)}
              role="switch"
              aria-checked={emailNotifs}
              aria-label="Toggle notifications"
            >
              <span className="toggle-thumb" />
            </button>
          </div>

          <div className="settings-row">
            <div>
              <h4>Profile Visibility Preference</h4>
              <p>Prepare visibility settings for future CoLearn modules.</p>
            </div>
            <select
              className="form-select"
              style={{ width: 190 }}
              value={visibility}
              onChange={(e) => handleTogglePreference('profileVisibility', e.target.value)}
            >
              <option value="college">College Community</option>
              <option value="public">Public</option>
              <option value="private">Private (Only Me)</option>
            </select>
          </div>
        </section>

        {/* Change Password */}
        <section className="card card-padded">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <Lock size={17} style={{ color: 'var(--primary)' }} />
            <h2 className="section-card-title">Security &amp; Password</h2>
          </div>
          <p className="section-card-sub" style={{ marginBottom: 18 }}>
            Keep your student account protected with a strong password.
          </p>

          <form onSubmit={handleChangePassword} className="auth-form">
            <div className="form-group">
              <label htmlFor="pw-current" className="form-label">
                Current Password
              </label>
              <input
                id="pw-current"
                type="password"
                className="form-input"
                placeholder="Enter your current password"
                value={passwords.currentPassword}
                onChange={(e) => setPasswords((p) => ({ ...p, currentPassword: e.target.value }))}
              />
            </div>

            <div className="auth-row-2">
              <div className="form-group">
                <label htmlFor="pw-new" className="form-label">
                  New Password
                </label>
                <input
                  id="pw-new"
                  type="password"
                  className="form-input"
                  placeholder="Minimum 6 characters"
                  value={passwords.newPassword}
                  onChange={(e) => setPasswords((p) => ({ ...p, newPassword: e.target.value }))}
                />
              </div>
              <div className="form-group">
                <label htmlFor="pw-confirm" className="form-label">
                  Confirm New Password
                </label>
                <input
                  id="pw-confirm"
                  type="password"
                  className="form-input"
                  placeholder="Re-enter new password"
                  value={passwords.confirmPassword}
                  onChange={(e) => setPasswords((p) => ({ ...p, confirmPassword: e.target.value }))}
                />
              </div>
            </div>

            <div>
              <button type="submit" className="btn btn-primary" disabled={changingPw}>
                {changingPw && <LoadingSpinner size="sm" />}
                Update Password
              </button>
            </div>
          </form>
        </section>

        {/* Danger Zone */}
        <section className="card card-padded danger-zone-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <ShieldAlert size={18} style={{ color: 'var(--danger)' }} />
            <h2 className="section-card-title" style={{ color: 'var(--danger)' }}>
              Danger Zone
            </h2>
          </div>
          <p className="section-card-sub" style={{ marginBottom: 18 }}>
            Permanently delete your student profile, skills, and learning interests. This action
            cannot be undone.
          </p>

          <button
            type="button"
            className="btn btn-danger-soft"
            onClick={() => setDeleteOpen(true)}
          >
            <Trash2 size={16} />
            Delete Student Account
          </button>
        </section>
      </div>

      <ConfirmModal
        isOpen={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onConfirm={handleDeleteAccount}
        title="Delete Student Account"
        message={`This will permanently erase ${student?.name}'s CoLearn profile, all technical and non-technical skills, and learning interests from MongoDB. Are you completely sure?`}
        confirmLabel="Permanently Delete"
        loading={deletingAccount}
      />
    </DashboardLayout>
  );
};

export default SettingsPage;
