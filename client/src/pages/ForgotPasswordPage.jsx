import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, KeyRound, Lock, ArrowLeft, CheckCircle2, AlertCircle, Sun, Moon } from 'lucide-react';
import BrandLogo from '../components/BrandLogo';
import LoadingSpinner from '../components/LoadingSpinner';
import { authService } from '../services/authService';
import { useTheme } from '../hooks/useTheme';
import { useToast } from '../hooks/useToast';
import { isValidEmail } from '../utils/validators';

const ForgotPasswordPage = () => {
  const { isDark, toggleTheme } = useTheme();
  const toast = useToast();
  const navigate = useNavigate();

  const [step, setStep] = useState('request'); // 'request' | 'reset'
  const [email, setEmail] = useState('');
  const [token, setToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [demoToken, setDemoToken] = useState('');
  const [feedback, setFeedback] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleRequestToken = async (e) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setFeedback({ type: 'error', message: 'Please enter a valid college email address.' });
      return;
    }

    setSubmitting(true);
    setFeedback({ type: '', message: '' });
    try {
      const data = await authService.forgotPassword(email.trim().toLowerCase());
      setFeedback({ type: 'success', message: data.message });
      if (data.demoResetToken) {
        setDemoToken(data.demoResetToken);
        setToken(data.demoResetToken);
      }
      setStep('reset');
    } catch (error) {
      setFeedback({ type: 'error', message: error.message });
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    if (!token.trim()) {
      setFeedback({ type: 'error', message: 'Please enter the reset token.' });
      return;
    }
    if (newPassword.length < 6) {
      setFeedback({ type: 'error', message: 'New password must be at least 6 characters.' });
      return;
    }

    setSubmitting(true);
    setFeedback({ type: '', message: '' });
    try {
      const data = await authService.resetPassword({ token: token.trim(), newPassword });
      toast.success(data.message, 'Password Reset');
      navigate('/login');
    } catch (error) {
      setFeedback({ type: 'error', message: error.message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-brand-panel">
        <BrandLogo to="/" light />
        <div className="auth-panel-content">
          <h1>Account recovery made simple.</h1>
          <p>
            Request a secure single-use reset token to regain access to your CoLearn student profile
            and skill inventory.
          </p>
        </div>
        <div className="auth-panel-footer">
          CoLearn · Module 1: Student Profile &amp; Skill Management
        </div>
      </div>

      <div className="auth-form-panel">
        <div className="auth-top-bar">
          <Link to="/login" className="btn btn-ghost btn-sm">
            <ArrowLeft size={15} />
            Back to Login
          </Link>
          <button
            type="button"
            className="btn-icon bordered"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        </div>

        <motion.div
          className="auth-card"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="auth-card-header">
            <h2>{step === 'request' ? 'Forgot Password?' : 'Reset Your Password'}</h2>
            <p>
              {step === 'request'
                ? 'Enter your registered email ID to generate a password reset token.'
                : 'Enter the reset token and choose a strong new password.'}
            </p>
          </div>

          {feedback.message && (
            <div className={`auth-alert ${feedback.type}`} role="alert">
              {feedback.type === 'success' ? (
                <CheckCircle2 size={17} style={{ flexShrink: 0, marginTop: 1 }} />
              ) : (
                <AlertCircle size={17} style={{ flexShrink: 0, marginTop: 1 }} />
              )}
              <span>{feedback.message}</span>
            </div>
          )}

          {demoToken && step === 'reset' && (
            <div className="auth-alert info" style={{ wordBreak: 'break-all' }}>
              <div>
                <strong>Dev Reset Token:</strong> <code>{demoToken}</code>
              </div>
            </div>
          )}

          {step === 'request' ? (
            <form onSubmit={handleRequestToken} className="auth-form" noValidate>
              <div className="form-group">
                <label htmlFor="fp-email" className="form-label">
                  College Email ID
                </label>
                <div className="input-wrapper">
                  <span className="input-icon">
                    <Mail size={16} />
                  </span>
                  <input
                    id="fp-email"
                    type="email"
                    className="form-input has-icon"
                    placeholder="student@college.edu"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <button type="submit" className="btn btn-primary btn-lg" disabled={submitting}>
                {submitting && <LoadingSpinner size="sm" />}
                Generate Reset Token
              </button>
            </form>
          ) : (
            <form onSubmit={handleResetPassword} className="auth-form" noValidate>
              <div className="form-group">
                <label htmlFor="fp-token" className="form-label">
                  Reset Token
                </label>
                <div className="input-wrapper">
                  <span className="input-icon">
                    <KeyRound size={16} />
                  </span>
                  <input
                    id="fp-token"
                    type="text"
                    className="form-input has-icon"
                    placeholder="Paste your reset token"
                    value={token}
                    onChange={(e) => setToken(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="fp-new-password" className="form-label">
                  New Password
                </label>
                <div className="input-wrapper">
                  <span className="input-icon">
                    <Lock size={16} />
                  </span>
                  <input
                    id="fp-new-password"
                    type="password"
                    className="form-input has-icon"
                    placeholder="Minimum 6 characters"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                  />
                </div>
              </div>

              <button type="submit" className="btn btn-primary btn-lg" disabled={submitting}>
                {submitting && <LoadingSpinner size="sm" />}
                Reset Password
              </button>
            </form>
          )}

          <div className="auth-footer-switch">
            Remembered your password?{' '}
            <Link to="/login" className="auth-link">
              Sign in
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
