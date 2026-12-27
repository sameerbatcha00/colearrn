import { useEffect, useMemo, useState } from 'react';
import {
  Brain,
  Cpu,
  Globe,
  Smartphone,
  Shield,
  Cloud,
  BarChart3,
  Bug,
  Palette,
  Wifi,
  Link2,
  LineChart,
  Compass,
  Plus,
  Check,
  X,
  Save,
} from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import LoadingSpinner from '../components/LoadingSpinner';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import { studentService } from '../services/studentService';
import { DEFAULT_LEARNING_INTERESTS } from '../utils/constants';

const INTEREST_ICONS = {
  'Artificial Intelligence': Brain,
  'Machine Learning': Cpu,
  'Web Development': Globe,
  'Mobile App Development': Smartphone,
  Cybersecurity: Shield,
  'Cloud Computing': Cloud,
  'Data Science': BarChart3,
  'Software Testing': Bug,
  'UI/UX Design': Palette,
  'Internet of Things': Wifi,
  Blockchain: Link2,
  'Data Analytics': LineChart,
};

const LearningInterestsPage = () => {
  const { student, updateStudentState } = useAuth();
  const toast = useToast();

  const [selected, setSelected] = useState(student?.learningInterests || []);
  const [savedSnapshot, setSavedSnapshot] = useState(student?.learningInterests || []);
  const [customInterest, setCustomInterest] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    const loadInterests = async () => {
      setLoading(true);
      try {
        const data = await studentService.getInterests();
        if (active) {
          const list = data.learningInterests || [];
          setSelected(list);
          setSavedSnapshot(list);
        }
      } catch (error) {
        if (active) toast.error(error.message || 'Could not load learning interests.');
      } finally {
        if (active) setLoading(false);
      }
    };
    loadInterests();
    return () => {
      active = false;
    };
  }, [toast]);

  const isDirty = useMemo(() => {
    if (selected.length !== savedSnapshot.length) return true;
    const a = [...selected].sort().join('|').toLowerCase();
    const b = [...savedSnapshot].sort().join('|').toLowerCase();
    return a !== b;
  }, [selected, savedSnapshot]);

  const customItems = useMemo(
    () =>
      selected.filter(
        (item) => !DEFAULT_LEARNING_INTERESTS.some((d) => d.toLowerCase() === item.toLowerCase())
      ),
    [selected]
  );

  const toggleInterest = (interest) => {
    setSelected((prev) => {
      const exists = prev.some((i) => i.toLowerCase() === interest.toLowerCase());
      return exists
        ? prev.filter((i) => i.toLowerCase() !== interest.toLowerCase())
        : [...prev, interest];
    });
  };

  const handleAddCustom = (e) => {
    e.preventDefault();
    const trimmed = customInterest.trim();
    if (!trimmed) return;
    if (trimmed.length > 60) {
      toast.warning('Interest name cannot exceed 60 characters.');
      return;
    }
    if (selected.some((i) => i.toLowerCase() === trimmed.toLowerCase())) {
      toast.warning(`"${trimmed}" is already selected.`);
      return;
    }
    setSelected((prev) => [...prev, trimmed]);
    setCustomInterest('');
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const data = await studentService.updateInterests(selected);
      const savedList = data.learningInterests || [];
      setSelected(savedList);
      setSavedSnapshot(savedList);
      if (data.student) updateStudentState(data.student);
      toast.success(data.message);
    } catch (error) {
      toast.error(error.message || 'Failed to save learning interests.');
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    setSelected(savedSnapshot);
  };

  return (
    <DashboardLayout>
      <div className="page-header">
        <div>
          <h1>Learning Interests</h1>
          <p>
            Select the technology domains and academic topics you are excited to explore and grow
            in.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          onClick={handleSave}
          disabled={saving || loading || !isDirty}
        >
          {saving ? <LoadingSpinner size="sm" /> : <Save size={16} />}
          Save Preferences
        </button>
      </div>

      {/* Currently Selected Summary */}
      <div className="card card-padded" style={{ marginBottom: 22 }}>
        <div className="section-card-header" style={{ marginBottom: 12 }}>
          <div>
            <h2 className="section-card-title">Selected Interests ({selected.length})</h2>
            <p className="section-card-sub">
              These interests are displayed on your dashboard and student profile.
            </p>
          </div>
          {selected.length > 0 && (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              style={{ color: 'var(--danger)' }}
              onClick={() => setSelected([])}
            >
              Clear All
            </button>
          )}
        </div>

        {selected.length === 0 ? (
          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
            No interests selected yet. Click cards below or add a custom topic.
          </p>
        ) : (
          <div className="chip-list">
            {selected.map((item) => (
              <span key={item} className="chip selected">
                {item}
                <button
                  type="button"
                  className="chip-remove"
                  onClick={() => toggleInterest(item)}
                  aria-label={`Remove ${item}`}
                >
                  <X size={13} />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Add Custom Interest */}
      <div className="card card-padded" style={{ marginBottom: 22 }}>
        <h3 className="section-card-title" style={{ marginBottom: 6 }}>
          Add Custom Interest
        </h3>
        <p className="section-card-sub" style={{ marginBottom: 14 }}>
          Don&apos;t see a topic you want to learn? Add your own domain below.
        </p>
        <form onSubmit={handleAddCustom} style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <input
            type="text"
            className="form-input"
            style={{ maxWidth: 360 }}
            placeholder="e.g., Robotics, Quantum Computing, Game Dev"
            value={customInterest}
            onChange={(e) => setCustomInterest(e.target.value)}
            maxLength={60}
          />
          <button type="submit" className="btn btn-secondary">
            <Plus size={16} />
            Add Interest
          </button>
        </form>

        {customItems.length > 0 && (
          <div style={{ marginTop: 14 }}>
            <span style={{ fontSize: '0.76rem', fontWeight: 600, color: 'var(--text-muted)' }}>
              YOUR CUSTOM TOPICS
            </span>
            <div className="chip-list" style={{ marginTop: 8 }}>
              {customItems.map((item) => (
                <span key={item} className="chip selected">
                  {item}
                  <button
                    type="button"
                    className="chip-remove"
                    onClick={() => toggleInterest(item)}
                    aria-label={`Remove ${item}`}
                  >
                    <X size={13} />
                  </button>
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Suggested Interest Grid */}
      <h3 className="section-card-title" style={{ marginBottom: 14 }}>
        Popular Learning Domains
      </h3>
      {loading ? (
        <LoadingSpinner label="Loading your saved learning interests..." />
      ) : (
        <div className="interests-grid">
          {DEFAULT_LEARNING_INTERESTS.map((interest) => {
            const Icon = INTEREST_ICONS[interest] || Compass;
            const isSelected = selected.some((i) => i.toLowerCase() === interest.toLowerCase());
            return (
              <button
                key={interest}
                type="button"
                className={`interest-option-card ${isSelected ? 'selected' : ''}`}
                onClick={() => toggleInterest(interest)}
                aria-pressed={isSelected}
              >
                <div className="interest-option-left">
                  <div className="interest-option-icon">
                    <Icon size={18} />
                  </div>
                  <span className="interest-option-name">{interest}</span>
                </div>
                <span className="interest-check">
                  <Check size={13} />
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Floating Save Bar when unsaved changes exist */}
      {isDirty && (
        <div className="sticky-save-bar">
          <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>
            You have unsaved changes ({selected.length} selected)
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button type="button" className="btn btn-secondary btn-sm" onClick={handleReset} disabled={saving}>
              Discard
            </button>
            <button type="button" className="btn btn-primary btn-sm" onClick={handleSave} disabled={saving}>
              {saving ? <LoadingSpinner size="sm" /> : <Save size={15} />}
              Save Preferences
            </button>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default LearningInterestsPage;
