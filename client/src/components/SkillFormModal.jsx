import { useEffect, useState } from 'react';
import Modal from './Modal';
import LoadingSpinner from './LoadingSpinner';
import { PROFICIENCY_LEVELS } from '../utils/constants';
import { validateSkillForm } from '../utils/validators';

const SkillFormModal = ({
  isOpen,
  onClose,
  onSubmit,
  title,
  categories,
  suggestions = [],
  existingSkills = [],
  initialSkill = null,
  saving = false,
}) => {
  const [form, setForm] = useState({
    skillName: '',
    category: categories[0] || 'Other',
    proficiencyLevel: 'Intermediate',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isOpen) {
      if (initialSkill) {
        setForm({
          skillName: initialSkill.skillName || '',
          category: initialSkill.category || categories[0] || 'Other',
          proficiencyLevel: initialSkill.proficiencyLevel || 'Intermediate',
        });
      } else {
        setForm({
          skillName: '',
          category: categories[0] || 'Other',
          proficiencyLevel: 'Intermediate',
        });
      }
      setErrors({});
    }
  }, [isOpen, initialSkill, categories]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateSkillForm(form, existingSkills, initialSkill?._id || null);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    await onSubmit({
      skillName: form.skillName.trim(),
      category: form.category.trim(),
      proficiencyLevel: form.proficiencyLevel,
    });
  };

  const applySuggestion = (suggestion) => {
    setForm((prev) => ({
      ...prev,
      skillName: suggestion.skillName,
      category: suggestion.category,
    }));
    setErrors((prev) => ({ ...prev, skillName: undefined }));
  };

  const availableSuggestions = suggestions.filter(
    (sug) =>
      !existingSkills.some(
        (ex) =>
          ex._id !== initialSkill?._id &&
          ex.skillName.toLowerCase() === sug.skillName.toLowerCase()
      )
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={saving ? () => {} : onClose}
      title={title}
      footer={
        <>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onClose}
            disabled={saving}
          >
            Cancel
          </button>
          <button
            type="submit"
            form="skill-form"
            className="btn btn-primary"
            disabled={saving}
          >
            {saving && <LoadingSpinner size="sm" />}
            {initialSkill ? 'Save Changes' : 'Add Skill'}
          </button>
        </>
      }
    >
      <form id="skill-form" onSubmit={handleSubmit} className="auth-form">
        <div className="form-group">
          <label htmlFor="skillName" className="form-label">
            Skill Name
          </label>
          <input
            id="skillName"
            type="text"
            className={`form-input ${errors.skillName ? 'error' : ''}`}
            placeholder="e.g., React.js or Enter a custom skill"
            value={form.skillName}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, skillName: e.target.value }));
              if (errors.skillName) setErrors((prev) => ({ ...prev, skillName: undefined }));
            }}
            maxLength={60}
            autoFocus
          />
          {errors.skillName && <span className="form-error">{errors.skillName}</span>}
        </div>

        {!initialSkill && availableSuggestions.length > 0 && (
          <div className="form-group">
            <span className="form-label" style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
              Quick Suggestions
            </span>
            <div className="chip-list">
              {availableSuggestions.slice(0, 8).map((sug) => (
                <button
                  key={sug.skillName}
                  type="button"
                  className={`chip clickable ${
                    form.skillName.toLowerCase() === sug.skillName.toLowerCase() ? 'selected' : ''
                  }`}
                  style={{ padding: '4px 10px', fontSize: '0.76rem' }}
                  onClick={() => applySuggestion(sug)}
                >
                  + {sug.skillName}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="form-group">
          <label htmlFor="skillCategory" className="form-label">
            Skill Category
          </label>
          <select
            id="skillCategory"
            className={`form-select ${errors.category ? 'error' : ''}`}
            value={form.category}
            onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          {errors.category && <span className="form-error">{errors.category}</span>}
        </div>

        <div className="form-group">
          <span className="form-label">Proficiency Level</span>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 10,
            }}
          >
            {PROFICIENCY_LEVELS.map((level) => {
              const active = form.proficiencyLevel === level;
              return (
                <button
                  key={level}
                  type="button"
                  onClick={() => setForm((prev) => ({ ...prev, proficiencyLevel: level }))}
                  style={{
                    padding: '11px 10px',
                    borderRadius: 10,
                    fontSize: '0.84rem',
                    fontWeight: 600,
                    border: active ? '1.5px solid var(--primary)' : '1px solid var(--border)',
                    background: active ? 'var(--primary-soft)' : 'var(--bg)',
                    color: active ? 'var(--primary)' : 'var(--text-secondary)',
                    transition: 'all 160ms ease',
                  }}
                >
                  {level}
                </button>
              );
            })}
          </div>
          {errors.proficiencyLevel && <span className="form-error">{errors.proficiencyLevel}</span>}
        </div>
      </form>
    </Modal>
  );
};

export default SkillFormModal;
