import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  AlertCircle,
  Sun,
  Moon,
  ArrowLeft,
  ShieldCheck,
  Sparkles,
  BarChart3,
} from 'lucide-react';
import BrandLogo from '../components/BrandLogo';
import LoadingSpinner from '../components/LoadingSpinner';
import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../hooks/useTheme';
import { useToast } from '../hooks/useToast';
import { validateLoginForm } from '../utils/validators';

const LoginPage = () => {
  const { login } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = location.state?.from?.pathname || '/dashboard';

  const [form, setForm] = useState({ email: '', password: '', rememberMe: true });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    if (apiError) setApiError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateLoginForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    setApiError('');
    try {
      const data = await login({
        email: form.email.trim().toLowerCase(),
        password: form.password,
        rememberMe: form.rememberMe,
      });
      toast.success(`Welcome back, ${data.student.name}!`, 'Login Successful');
      navigate(redirectTo, { replace: true });
    } catch (error) {
      setApiError(error.message || 'Invalid email or password.');
      toast.error(error.message || 'Login failed.', 'Authentication Failed');
    } finally {
      setSubmitting(false);
    }
  };

  const fillDemoAccount = () => {
    setForm({
      email: 'aarav.sharma@colearn.edu',
      password: 'Password@123',
      rememberMe: true,
    });
    setErrors({});
    setApiError('');
  };

  return (
    <div className="auth-page">
      {/* Left Brand Showcase */}
      <div className="auth-brand-panel">
        <BrandLogo to="/" light />

        <div className="auth-panel-content">
          <h1>Welcome back to your learning workspace.</h1>
          <p>
            Manage your verified academic identity, organize technical and soft skills, and track
            your proficiency milestones — all inside CoLearn Module 1.
          </p>

          <div className="auth-feature-list">
            <div className="auth-feature-item">
              <div className="auth-feature-icon">
                <ShieldCheck size={17} />
              </div>
              <span>Secure JWT authentication &amp; bcrypt password hashing</span>
            </div>
            <div className="auth-feature-item">
              <div className="auth-feature-icon">
                <BarChart3 size={17} />
              </div>
              <span>Real-time profile completion &amp; proficiency charts</span>
            </div>
            <div className="auth-feature-item">
              <div className="auth-feature-icon">
                <Sparkles size={17} />
              </div>
              <span>Persistent MongoDB records across every session</span>
            </div>
          </div>
        </div>

        <div className="auth-panel-footer">
          CoLearn · Module 1: Student Profile &amp; Skill Management
        </div>
      </div>

      {/* Right Login Form */}
      <div className="auth-form-panel">
        <div className="auth-top-bar">
          <Link to="/" className="btn btn-ghost btn-sm">
            <ArrowLeft size={15} />
            Back to Home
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
          transition={{ duration: 0.35 }}
        >
          <div className="auth-card-header">
            <h2>Sign in to CoLearn</h2>
            <p>Enter your college email and password to access your dashboard.</p>
          </div>

          {apiError && (
            <div className="auth-alert error" role="alert">
              <AlertCircle size={17} style={{ flexShrink: 0, marginTop: 1 }} />
              <span>{apiError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-form" noValidate>
            <div className="form-group">
              <label htmlFor="login-email" className="form-label">
                College Email ID
              </label>
              <div className="input-wrapper">
                <span className="input-icon">
                  <Mail size={17} />
                </span>
                <input
                  id="login-email"
                  type="email"
                  className={`form-input has-icon ${errors.email ? 'error' : ''}`}
                  placeholder="student@college.edu"
                  value={form.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  autoComplete="email"
                />
              </div>
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="login-password" className="form-label">
                Password
              </label>
              <div className="input-wrapper">
                <span className="input-icon">
                  <Lock size={17} />
                </span>
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  className={`form-input has-icon has-right ${errors.password ? 'error' : ''}`}
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={(e) => handleChange('password', e.target.value)}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="input-action-right"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
              {errors.password && <span className="form-error">{errors.password}</span>}
            </div>

            <div className="auth-options-row">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={form.rememberMe}
                  onChange={(e) => handleChange('rememberMe', e.target.checked)}
                />
                Remember me
              </label>
              <Link to="/forgot-password" className="auth-link">
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-lg"
              style={{ width: '100%', marginTop: 6 }}
              disabled={submitting}
            >
              {submitting && <LoadingSpinner size="sm" />}
              {submitting ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="demo-credentials-box">
            <div>
              <strong style={{ color: 'var(--text-main)' }}>Demo Student:</strong>{' '}
              aarav.sharma@colearn.edu
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 2 }}>
                Password: <code>Password@123</code>
              </div>
            </div>
            <button type="button" className="btn btn-soft btn-sm" onClick={fillDemoAccount}>
              Auto-fill
            </button>
          </div>

          <div className="auth-footer-switch">
            Don&apos;t have a student account?{' '}
            <Link to="/register" className="auth-link">
              Create account
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default LoginPage;
