import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  User,
  Hash,
  Mail,
  Lock,
  Eye,
  EyeOff,
  AlertCircle,
  Sun,
  Moon,
  ArrowLeft,
  GraduationCap,
  Code2,
  Compass,
} from 'lucide-react';
import BrandLogo from '../components/BrandLogo';
import LoadingSpinner from '../components/LoadingSpinner';
import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../hooks/useTheme';
import { useToast } from '../hooks/useToast';
import { DEPARTMENTS, YEAR_OF_STUDY_OPTIONS } from '../utils/constants';
import { validateRegisterForm } from '../utils/validators';

const RegisterPage = () => {
  const { register } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const toast = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    registerNumber: '',
    department: DEPARTMENTS[0],
    yearOfStudy: '4th Year',
    email: '',
    password: '',
    confirmPassword: '',
  });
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
    const validationErrors = validateRegisterForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    setApiError('');
    try {
      await register({
        name: form.name.trim(),
        registerNumber: form.registerNumber.trim().toUpperCase(),
        department: form.department,
        yearOfStudy: form.yearOfStudy,
        email: form.email.trim().toLowerCase(),
        password: form.password,
        confirmPassword: form.confirmPassword,
      });
      toast.success('Your CoLearn student profile has been created!', 'Registration Complete');
      navigate('/dashboard', { replace: true });
    } catch (error) {
      setApiError(error.message || 'Could not create account.');
      toast.error(error.message || 'Registration failed.', 'Error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-brand-panel">
        <BrandLogo to="/" light />

        <div className="auth-panel-content">
          <h1>Start building your verified student skill profile.</h1>
          <p>
            Join CoLearn to document your academic identity, showcase technical and non-technical
            abilities, and track your learning interests in one refined dashboard.
          </p>

          <div className="auth-feature-list">
            <div className="auth-feature-item">
              <div className="auth-feature-icon">
                <GraduationCap size={17} />
              </div>
              <span>Academic profile with department &amp; register number</span>
            </div>
            <div className="auth-feature-item">
              <div className="auth-feature-icon">
                <Code2 size={17} />
              </div>
              <span>Suggested &amp; custom technical + soft skills tracking</span>
            </div>
            <div className="auth-feature-item">
              <div className="auth-feature-icon">
                <Compass size={17} />
              </div>
              <span>Personalized learning &amp; career interest curation</span>
            </div>
          </div>
        </div>

        <div className="auth-panel-footer">
          CoLearn · Module 1: Student Profile &amp; Skill Management
        </div>
      </div>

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
          className="auth-card wide"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div className="auth-card-header">
            <h2>Create Student Account</h2>
            <p>Fill in your academic details below to get started with CoLearn.</p>
          </div>

          {apiError && (
            <div className="auth-alert error" role="alert">
              <AlertCircle size={17} style={{ flexShrink: 0, marginTop: 1 }} />
              <span>{apiError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-form" noValidate>
            <div className="auth-row-2">
              <div className="form-group">
                <label htmlFor="reg-name" className="form-label">
                  Student Name
                </label>
                <div className="input-wrapper">
                  <span className="input-icon">
                    <User size={16} />
                  </span>
                  <input
                    id="reg-name"
                    type="text"
                    className={`form-input has-icon ${errors.name ? 'error' : ''}`}
                    placeholder="e.g., Priya Nair"
                    value={form.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                  />
                </div>
                {errors.name && <span className="form-error">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="reg-number" className="form-label">
                  Register Number
                </label>
                <div className="input-wrapper">
                  <span className="input-icon">
                    <Hash size={16} />
                  </span>
                  <input
                    id="reg-number"
                    type="text"
                    className={`form-input has-icon ${errors.registerNumber ? 'error' : ''}`}
                    placeholder="e.g., 22CSE1085"
                    value={form.registerNumber}
                    onChange={(e) => handleChange('registerNumber', e.target.value.toUpperCase())}
                  />
                </div>
                {errors.registerNumber && <span className="form-error">{errors.registerNumber}</span>}
              </div>
            </div>

            <div className="auth-row-2">
              <div className="form-group">
                <label htmlFor="reg-dept" className="form-label">
                  Department
                </label>
                <select
                  id="reg-dept"
                  className={`form-select ${errors.department ? 'error' : ''}`}
                  value={form.department}
                  onChange={(e) => handleChange('department', e.target.value)}
                >
                  {DEPARTMENTS.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
                {errors.department && <span className="form-error">{errors.department}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="reg-year" className="form-label">
                  Year of Study
                </label>
                <select
                  id="reg-year"
                  className={`form-select ${errors.yearOfStudy ? 'error' : ''}`}
                  value={form.yearOfStudy}
                  onChange={(e) => handleChange('yearOfStudy', e.target.value)}
                >
                  {YEAR_OF_STUDY_OPTIONS.map((yr) => (
                    <option key={yr} value={yr}>
                      {yr}
                    </option>
                  ))}
                </select>
                {errors.yearOfStudy && <span className="form-error">{errors.yearOfStudy}</span>}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="reg-email" className="form-label">
                College Email ID
              </label>
              <div className="input-wrapper">
                <span className="input-icon">
                  <Mail size={16} />
                </span>
                <input
                  id="reg-email"
                  type="email"
                  className={`form-input has-icon ${errors.email ? 'error' : ''}`}
                  placeholder="your.name@college.edu"
                  value={form.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  autoComplete="email"
                />
              </div>
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>

            <div className="auth-row-2">
              <div className="form-group">
                <label htmlFor="reg-password" className="form-label">
                  Password
                </label>
                <div className="input-wrapper">
                  <span className="input-icon">
                    <Lock size={16} />
                  </span>
                  <input
                    id="reg-password"
                    type={showPassword ? 'text' : 'password'}
                    className={`form-input has-icon has-right ${errors.password ? 'error' : ''}`}
                    placeholder="Min. 6 characters"
                    value={form.password}
                    onChange={(e) => handleChange('password', e.target.value)}
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    className="input-action-right"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {errors.password && <span className="form-error">{errors.password}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="reg-confirm" className="form-label">
                  Confirm Password
                </label>
                <div className="input-wrapper">
                  <span className="input-icon">
                    <Lock size={16} />
                  </span>
                  <input
                    id="reg-confirm"
                    type={showPassword ? 'text' : 'password'}
                    className={`form-input has-icon ${errors.confirmPassword ? 'error' : ''}`}
                    placeholder="Re-enter password"
                    value={form.confirmPassword}
                    onChange={(e) => handleChange('confirmPassword', e.target.value)}
                    autoComplete="new-password"
                  />
                </div>
                {errors.confirmPassword && (
                  <span className="form-error">{errors.confirmPassword}</span>
                )}
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-lg"
              style={{ width: '100%', marginTop: 6 }}
              disabled={submitting}
            >
              {submitting && <LoadingSpinner size="sm" />}
              {submitting ? 'Creating Account...' : 'Create Student Account'}
            </button>
          </form>

          <div className="auth-footer-switch">
            Already have an account?{' '}
            <Link to="/login" className="auth-link">
              Sign in here
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default RegisterPage;
