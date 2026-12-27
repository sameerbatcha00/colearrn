import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Save,
  X,
  Plus,
  Code2,
  Users,
  Compass,
  Briefcase,
  ArrowRight,
  Calendar,
} from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import ProfileCard from '../components/ProfileCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { ProfileSkeleton } from '../components/SkeletonLoader';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import { studentService } from '../services/studentService';
import {
  DEPARTMENTS,
  YEAR_OF_STUDY_OPTIONS,
  CAREER_INTEREST_SUGGESTIONS,
} from '../utils/constants';
import { validateProfileForm } from '../utils/validators';
import { formatDate } from '../utils/formatters';

const ProfilePage = ({ initialEditMode = false }) => {
  const { student, updateStudentState } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(initialEditMode);
  const [saving, setSaving] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [customCareer, setCustomCareer] = useState('');
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    name: '',
    department: '',
    yearOfStudy: '',
    collegeName: '',
    phone: '',
    bio: '',
    careerInterests: [],
  });

  useEffect(() => {
    setIsEditing(initialEditMode);
  }, [initialEditMode]);

  useEffect(() => {
    if (student) {
      setForm({
        name: student.name || '',
        department: student.department || DEPARTMENTS[0],
        yearOfStudy: student.yearOfStudy || YEAR_OF_STUDY_OPTIONS[0],
        collegeName: student.collegeName || '',
        phone: student.phone || '',
        bio: student.bio || '',
        careerInterests: Array.isArray(student.careerInterests) ? student.careerInterests : [],
      });
    }
  }, [student]);

  if (!student) {
    return (
      <DashboardLayout>
        <ProfileSkeleton />
      </DashboardLayout>
    );
  }

  const handleStartEdit = () => {
    setIsEditing(true);
    setErrors({});
  };

  const handleCancelEdit = () => {
    setForm({
      name: student.name || '',
      department: student.department || DEPARTMENTS[0],
      yearOfStudy: student.yearOfStudy || YEAR_OF_STUDY_OPTIONS[0],
      collegeName: student.collegeName || '',
      phone: student.phone || '',
      bio: student.bio || '',
      careerInterests: Array.isArray(student.careerInterests) ? student.careerInterests : [],
    });
    setErrors({});
    setIsEditing(false);
    if (initialEditMode) navigate('/profile');
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    const validationErrors = validateProfileForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      toast.error('Please fix the highlighted fields before saving.', 'Validation Error');
      return;
    }

    setSaving(true);
    try {
      const data = await studentService.updateProfile({
        name: form.name.trim(),
        department: form.department,
        yearOfStudy: form.yearOfStudy,
        collegeName: form.collegeName.trim(),
        phone: form.phone.trim(),
        bio: form.bio.trim(),
        careerInterests: form.careerInterests,
      });
      updateStudentState(data.student);
      toast.success('Profile updated successfully!');
      setIsEditing(false);
      if (initialEditMode) navigate('/profile');
    } catch (error) {
      toast.error(error.message || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  const handleUploadAvatar = async (file) => {
    if (file.size > 2 * 1024 * 1024) {
      toast.error('Image size must be 2 MB or smaller.');
      return;
    }
    setUploadingAvatar(true);
    try {
      const data = await studentService.uploadAvatar(file);
      updateStudentState(data.student);
      toast.success('Profile picture updated!');
    } catch (error) {
      toast.error(error.message || 'Failed to upload image.');
    } finally {
      setUploadingAvatar(false);
    }
  };

  const handleRemoveAvatar = async () => {
    setUploadingAvatar(true);
    try {
      const data = await studentService.removeAvatar();
      updateStudentState(data.student);
      toast.info('Profile picture removed.');
    } catch (error) {
      toast.error(error.message || 'Failed to remove image.');
    } finally {
      setUploadingAvatar(false);
    }
  };

  const toggleCareerInterest = (interest) => {
    setForm((prev) => {
      const exists = prev.careerInterests.some(
        (c) => c.toLowerCase() === interest.toLowerCase()
      );
      return {
        ...prev,
        careerInterests: exists
          ? prev.careerInterests.filter((c) => c.toLowerCase() !== interest.toLowerCase())
          : [...prev.careerInterests, interest],
      };
    });
  };

  const addCustomCareer = () => {
    const trimmed = customCareer.trim();
    if (!trimmed) return;
    if (form.careerInterests.some((c) => c.toLowerCase() === trimmed.toLowerCase())) {
      toast.warning(`"${trimmed}" is already added.`);
      return;
    }
    setForm((prev) => ({ ...prev, careerInterests: [...prev.careerInterests, trimmed] }));
    setCustomCareer('');
  };

  return (
    <DashboardLayout>
      <div className="page-header">
        <div>
          <h1>{isEditing ? 'Edit Profile' : 'My Profile'}</h1>
          <p>
            {isEditing
              ? 'Update your personal, academic, and career information.'
              : 'View your verified student identity, skills summary, and interests.'}
          </p>
        </div>
        {!isEditing && (
          <span className="badge badge-primary" style={{ padding: '7px 13px', fontSize: '0.8rem' }}>
            Profile {student.profileCompletion ?? student.stats?.profileCompletion?.percentage ?? 0}% Complete
          </span>
        )}
      </div>

      <ProfileCard
        student={student}
        isEditing={isEditing}
        onStartEdit={handleStartEdit}
        onUploadAvatar={handleUploadAvatar}
        onRemoveAvatar={handleRemoveAvatar}
        uploadingAvatar={uploadingAvatar}
      />

      {isEditing ? (
        <form onSubmit={handleSaveProfile} noValidate>
          <div className="dashboard-grid-equal">
            {/* Personal Information Form */}
            <div className="card card-padded">
              <div className="section-card-header">
                <h3 className="section-card-title">Personal Information</h3>
              </div>
              <div className="auth-form">
                <div className="form-group">
                  <label htmlFor="pf-name" className="form-label">
                    Full Name
                  </label>
                  <input
                    id="pf-name"
                    type="text"
                    className={`form-input ${errors.name ? 'error' : ''}`}
                    value={form.name}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                  />
                  {errors.name && <span className="form-error">{errors.name}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="pf-email" className="form-label">
                    Email ID
                    <span className="form-hint">Primary account identifier</span>
                  </label>
                  <input id="pf-email" type="email" className="form-input" value={student.email} disabled />
                </div>

                <div className="form-group">
                  <label htmlFor="pf-regno" className="form-label">
                    Register Number
                    <span className="form-hint">Unique university ID</span>
                  </label>
                  <input
                    id="pf-regno"
                    type="text"
                    className="form-input"
                    value={student.registerNumber}
                    disabled
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="pf-phone" className="form-label">
                    Phone Number
                    <span className="form-hint">Optional</span>
                  </label>
                  <input
                    id="pf-phone"
                    type="tel"
                    className={`form-input ${errors.phone ? 'error' : ''}`}
                    placeholder="+91 98765 43210"
                    value={form.phone}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, phone: e.target.value }));
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                  />
                  {errors.phone && <span className="form-error">{errors.phone}</span>}
                </div>
              </div>
            </div>

            {/* Academic Information Form */}
            <div className="card card-padded">
              <div className="section-card-header">
                <h3 className="section-card-title">Academic Information</h3>
              </div>
              <div className="auth-form">
                <div className="form-group">
                  <label htmlFor="pf-college" className="form-label">
                    College Name
                  </label>
                  <input
                    id="pf-college"
                    type="text"
                    className="form-input"
                    placeholder="Enter your college or university name"
                    value={form.collegeName}
                    onChange={(e) => setForm((prev) => ({ ...prev, collegeName: e.target.value }))}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="pf-dept" className="form-label">
                    Department
                  </label>
                  <select
                    id="pf-dept"
                    className={`form-select ${errors.department ? 'error' : ''}`}
                    value={form.department}
                    onChange={(e) => setForm((prev) => ({ ...prev, department: e.target.value }))}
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
                  <label htmlFor="pf-year" className="form-label">
                    Year of Study
                  </label>
                  <select
                    id="pf-year"
                    className={`form-select ${errors.yearOfStudy ? 'error' : ''}`}
                    value={form.yearOfStudy}
                    onChange={(e) => setForm((prev) => ({ ...prev, yearOfStudy: e.target.value }))}
                  >
                    {YEAR_OF_STUDY_OPTIONS.map((yr) => (
                      <option key={yr} value={yr}>
                        {yr}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="pf-bio" className="form-label">
                    Short Bio
                    <span className="form-hint">{form.bio.length}/500</span>
                  </label>
                  <textarea
                    id="pf-bio"
                    className={`form-textarea ${errors.bio ? 'error' : ''}`}
                    placeholder="Tell peers about your academic focus, strengths, and goals..."
                    value={form.bio}
                    maxLength={500}
                    onChange={(e) => setForm((prev) => ({ ...prev, bio: e.target.value }))}
                  />
                  {errors.bio && <span className="form-error">{errors.bio}</span>}
                </div>
              </div>
            </div>
          </div>

          {/* Career Interests Editor */}
          <div className="card card-padded" style={{ marginBottom: 22 }}>
            <div className="section-card-header">
              <div>
                <h3 className="section-card-title">Career Interests</h3>
                <p className="section-card-sub">
                  Select target career paths or add your own custom interests
                </p>
              </div>
            </div>

            {form.careerInterests.length > 0 && (
              <div className="chip-list" style={{ marginBottom: 14 }}>
                {form.careerInterests.map((role) => (
                  <span key={role} className="chip selected">
                    {role}
                    <button
                      type="button"
                      className="chip-remove"
                      onClick={() => toggleCareerInterest(role)}
                      aria-label={`Remove ${role}`}
                    >
                      <X size={13} />
                    </button>
                  </span>
                ))}
              </div>
            )}

            <div style={{ display: 'flex', gap: 10, marginBottom: 14, flexWrap: 'wrap' }}>
              <input
                type="text"
                className="form-input"
                style={{ maxWidth: 320 }}
                placeholder="Add custom career interest..."
                value={customCareer}
                onChange={(e) => setCustomCareer(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addCustomCareer();
                  }
                }}
              />
              <button type="button" className="btn btn-secondary btn-sm" onClick={addCustomCareer}>
                <Plus size={15} />
                Add
              </button>
            </div>

            <div className="chip-list">
              {CAREER_INTEREST_SUGGESTIONS.filter(
                (sug) => !form.careerInterests.some((c) => c.toLowerCase() === sug.toLowerCase())
              ).map((sug) => (
                <button
                  key={sug}
                  type="button"
                  className="chip clickable"
                  onClick={() => toggleCareerInterest(sug)}
                >
                  + {sug}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleCancelEdit}
              disabled={saving}
            >
              Cancel Editing
            </button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? <LoadingSpinner size="sm" /> : <Save size={16} />}
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      ) : (
        <>
          <div className="dashboard-grid-equal">
            {/* Personal Information */}
            <div className="card card-padded">
              <div className="section-card-header">
                <h3 className="section-card-title">Personal Information</h3>
              </div>
              <div className="profile-info-grid">
                <div>
                  <div className="profile-field-label">Full Name</div>
                  <div className="profile-field-value">{student.name}</div>
                </div>
                <div>
                  <div className="profile-field-label">Register Number</div>
                  <div className="profile-field-value">{student.registerNumber}</div>
                </div>
                <div>
                  <div className="profile-field-label">Email ID</div>
                  <div className="profile-field-value" style={{ wordBreak: 'break-word' }}>
                    {student.email}
                  </div>
                </div>
                <div>
                  <div className="profile-field-label">Phone Number</div>
                  <div className="profile-field-value">
                    {student.phone || (
                      <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>Not added</span>
                    )}
                  </div>
                </div>
                <div>
                  <div className="profile-field-label">Joined On</div>
                  <div
                    className="profile-field-value"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
                  >
                    <Calendar size={14} style={{ color: 'var(--text-muted)' }} />
                    {formatDate(student.createdAt)}
                  </div>
                </div>
              </div>
            </div>

            {/* Academic Information */}
            <div className="card card-padded">
              <div className="section-card-header">
                <h3 className="section-card-title">Academic Information</h3>
              </div>
              <div className="profile-info-grid">
                <div style={{ gridColumn: '1 / -1' }}>
                  <div className="profile-field-label">College Name</div>
                  <div className="profile-field-value">{student.collegeName || 'Not specified'}</div>
                </div>
                <div>
                  <div className="profile-field-label">Department</div>
                  <div className="profile-field-value">{student.department}</div>
                </div>
                <div>
                  <div className="profile-field-label">Year of Study</div>
                  <div className="profile-field-value">{student.yearOfStudy}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Bio & Career Interests */}
          <div className="card card-padded" style={{ marginBottom: 20 }}>
            <div className="section-card-header">
              <h3 className="section-card-title">About &amp; Career Interests</h3>
            </div>
            <div style={{ marginBottom: 20 }}>
              <div className="profile-field-label">Short Bio</div>
              <p
                style={{
                  fontSize: '0.94rem',
                  color: student.bio ? 'var(--text-main)' : 'var(--text-muted)',
                  lineHeight: 1.65,
                }}
              >
                {student.bio || 'No bio added yet. Click "Edit Profile" to introduce yourself.'}
              </p>
            </div>
            <div>
              <div className="profile-field-label" style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                <Briefcase size={13} />
                Career Interests
              </div>
              {student.careerInterests && student.careerInterests.length > 0 ? (
                <div className="chip-list">
                  {student.careerInterests.map((role) => (
                    <span key={role} className="chip selected">
                      {role}
                    </span>
                  ))}
                </div>
              ) : (
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                  No career interests added yet.
                </p>
              )}
            </div>
          </div>

          {/* Quick Snapshots of Skills & Learning Interests */}
          <div className="dashboard-grid-3">
            <div className="card card-padded">
              <div className="section-card-header" style={{ marginBottom: 12 }}>
                <h3 className="section-card-title" style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                  <Code2 size={17} style={{ color: 'var(--primary)' }} />
                  Technical Skills ({student.technicalSkills?.length || 0})
                </h3>
                <Link to="/skills/technical" className="btn btn-ghost btn-sm" style={{ padding: '4px 8px' }}>
                  <ArrowRight size={14} />
                </Link>
              </div>
              <div className="chip-list">
                {(student.technicalSkills || []).length === 0 ? (
                  <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>None added yet.</span>
                ) : (
                  student.technicalSkills.map((s) => (
                    <span key={s._id} className="chip">
                      {s.skillName}
                    </span>
                  ))
                )}
              </div>
            </div>

            <div className="card card-padded">
              <div className="section-card-header" style={{ marginBottom: 12 }}>
                <h3 className="section-card-title" style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                  <Users size={17} style={{ color: 'var(--secondary)' }} />
                  Non-Technical ({student.nonTechnicalSkills?.length || 0})
                </h3>
                <Link to="/skills/non-technical" className="btn btn-ghost btn-sm" style={{ padding: '4px 8px' }}>
                  <ArrowRight size={14} />
                </Link>
              </div>
              <div className="chip-list">
                {(student.nonTechnicalSkills || []).length === 0 ? (
                  <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>None added yet.</span>
                ) : (
                  student.nonTechnicalSkills.map((s) => (
                    <span key={s._id} className="chip">
                      {s.skillName}
                    </span>
                  ))
                )}
              </div>
            </div>

            <div className="card card-padded">
              <div className="section-card-header" style={{ marginBottom: 12 }}>
                <h3 className="section-card-title" style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                  <Compass size={17} style={{ color: 'var(--success)' }} />
                  Learning Interests ({student.learningInterests?.length || 0})
                </h3>
                <Link to="/interests" className="btn btn-ghost btn-sm" style={{ padding: '4px 8px' }}>
                  <ArrowRight size={14} />
                </Link>
              </div>
              <div className="chip-list">
                {(student.learningInterests || []).length === 0 ? (
                  <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>None selected yet.</span>
                ) : (
                  student.learningInterests.map((item) => (
                    <span key={item} className="chip selected">
                      {item}
                    </span>
                  ))
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </DashboardLayout>
  );
};

export default ProfilePage;
