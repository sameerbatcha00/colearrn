import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Plus, Search, Code2, Users, Sparkles } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import SkillCard from '../components/SkillCard';
import SkillFormModal from '../components/SkillFormModal';
import ConfirmModal from '../components/ConfirmModal';
import EmptyState from '../components/EmptyState';
import { SkillsSkeleton } from '../components/SkeletonLoader';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import { useDebounce } from '../hooks/useDebounce';
import { PROFICIENCY_LEVELS } from '../utils/constants';

const SkillsManagerView = ({
  type,
  title,
  subtitle,
  suggestions,
  categories,
  api,
  fieldKey,
}) => {
  const { student, updateStudentState } = useAuth();
  const toast = useToast();
  const [searchParams] = useSearchParams();

  const [skills, setSkills] = useState(student?.[fieldKey] || []);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');
  const [proficiencyFilter, setProficiencyFilter] = useState('All');
  const debouncedSearch = useDebounce(searchTerm, 180);

  const [formOpen, setFormOpen] = useState(false);
  const [editingSkill, setEditingSkill] = useState(null);
  const [saving, setSaving] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let active = true;
    const loadSkills = async () => {
      setLoading(true);
      try {
        const data = await api.list();
        if (active) setSkills(data.skills || []);
      } catch (error) {
        if (active) toast.error(error.message || 'Failed to load skills.');
      } finally {
        if (active) setLoading(false);
      }
    };
    loadSkills();
    return () => {
      active = false;
    };
  }, [api, toast]);

  useEffect(() => {
    setSearchTerm(searchParams.get('q') || '');
    setProficiencyFilter('All');
    setFormOpen(false);
    setEditingSkill(null);
    setDeleteTarget(null);
  }, [type, searchParams]);

  const filteredSkills = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();
    return skills.filter((skill) => {
      const matchesLevel =
        proficiencyFilter === 'All' || skill.proficiencyLevel === proficiencyFilter;
      const matchesQuery =
        !query ||
        skill.skillName.toLowerCase().includes(query) ||
        skill.category.toLowerCase().includes(query);
      return matchesLevel && matchesQuery;
    });
  }, [skills, debouncedSearch, proficiencyFilter]);

  const proficiencyCounts = useMemo(() => {
    const counts = { All: skills.length, Beginner: 0, Intermediate: 0, Advanced: 0 };
    skills.forEach((s) => {
      if (counts[s.proficiencyLevel] !== undefined) counts[s.proficiencyLevel] += 1;
    });
    return counts;
  }, [skills]);

  const unusedSuggestions = useMemo(
    () =>
      suggestions.filter(
        (sug) => !skills.some((ex) => ex.skillName.toLowerCase() === sug.skillName.toLowerCase())
      ),
    [suggestions, skills]
  );

  const openAddModal = () => {
    setEditingSkill(null);
    setFormOpen(true);
  };

  const openEditModal = (skill) => {
    setEditingSkill(skill);
    setFormOpen(true);
  };

  const handleSaveSkill = async (payload) => {
    setSaving(true);
    try {
      const data = editingSkill
        ? await api.update(editingSkill._id, payload)
        : await api.add(payload);

      setSkills(data.skills || []);
      if (data.student) updateStudentState(data.student);
      toast.success(data.message);
      setFormOpen(false);
      setEditingSkill(null);
    } catch (error) {
      toast.error(error.message || 'Could not save skill.');
    } finally {
      setSaving(false);
    }
  };

  const handleQuickAddSuggestion = async (suggestion) => {
    try {
      const data = await api.add({
        skillName: suggestion.skillName,
        category: suggestion.category,
        proficiencyLevel: 'Intermediate',
      });
      setSkills(data.skills || []);
      if (data.student) updateStudentState(data.student);
      toast.success(data.message);
    } catch (error) {
      toast.error(error.message || 'Could not add suggestion.');
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const data = await api.remove(deleteTarget._id);
      setSkills(data.skills || []);
      if (data.student) updateStudentState(data.student);
      toast.success(data.message);
      setDeleteTarget(null);
    } catch (error) {
      toast.error(error.message || 'Could not delete skill.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="page-header">
        <div>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={openAddModal}>
          <Plus size={17} />
          Add {type === 'technical' ? 'Technical' : 'Non-Technical'} Skill
        </button>
      </div>

      {/* Clean Switcher Between Technical & Non-Technical */}
      <div className="skills-tabs" role="tablist">
        <Link
          to="/skills/technical"
          role="tab"
          aria-selected={type === 'technical'}
          className={`skills-tab ${type === 'technical' ? 'active' : ''}`}
        >
          <Code2 size={16} />
          Technical Skills
          <span className="badge badge-neutral" style={{ padding: '2px 7px', fontSize: '0.7rem' }}>
            {student?.technicalSkills?.length ?? (type === 'technical' ? skills.length : 0)}
          </span>
        </Link>
        <Link
          to="/skills/non-technical"
          role="tab"
          aria-selected={type === 'non-technical'}
          className={`skills-tab ${type === 'non-technical' ? 'active' : ''}`}
        >
          <Users size={16} />
          Non-Technical Skills
          <span className="badge badge-neutral" style={{ padding: '2px 7px', fontSize: '0.7rem' }}>
            {student?.nonTechnicalSkills?.length ?? (type === 'non-technical' ? skills.length : 0)}
          </span>
        </Link>
      </div>

      {/* Search & Proficiency Filter Toolbar */}
      <div className="toolbar">
        <div className="toolbar-left">
          <div className="search-box">
            <span className="input-icon">
              <Search size={16} />
            </span>
            <input
              type="search"
              className="form-input has-icon"
              placeholder={`Search ${type === 'technical' ? 'technical' : 'soft'} skills or categories...`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="filter-pills" role="group" aria-label="Filter by proficiency">
            {['All', ...PROFICIENCY_LEVELS].map((level) => (
              <button
                key={level}
                type="button"
                className={`filter-pill ${proficiencyFilter === level ? 'active' : ''}`}
                onClick={() => setProficiencyFilter(level)}
              >
                {level} ({proficiencyCounts[level] || 0})
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Skills Grid */}
      {loading ? (
        <SkillsSkeleton />
      ) : skills.length === 0 ? (
        <EmptyState
          icon={type === 'technical' ? Code2 : Users}
          title={`No ${type === 'technical' ? 'technical' : 'non-technical'} skills yet`}
          description="Add skills manually or click any quick suggestion below to start organizing your competency profile."
          actionLabel={`Add Your First ${type === 'technical' ? 'Technical' : 'Soft'} Skill`}
          onAction={openAddModal}
        />
      ) : filteredSkills.length === 0 ? (
        <div>
          <EmptyState
            icon={Search}
            title="No matching skills found"
            description="Try clearing your search query or switching the proficiency level filter."
            actionLabel="Clear Filters"
            onAction={() => {
              setSearchTerm('');
              setProficiencyFilter('All');
            }}
          />
          {searchTerm.trim() && (
            <div style={{ textAlign: 'center', marginTop: 12 }}>
              <Link
                to={`${type === 'technical' ? '/skills/non-technical' : '/skills/technical'}?q=${encodeURIComponent(
                  searchTerm.trim()
                )}`}
                className="btn btn-soft btn-sm"
              >
                Search &ldquo;{searchTerm.trim()}&rdquo; in{' '}
                {type === 'technical' ? 'Non-Technical' : 'Technical'} Skills
              </Link>
            </div>
          )}
        </div>
      ) : (
        <div className="skills-grid">
          <AnimatePresence>
            {filteredSkills.map((skill) => (
              <SkillCard
                key={skill._id}
                skill={skill}
                type={type}
                onEdit={openEditModal}
                onDelete={(s) => setDeleteTarget(s)}
              />
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Quick Suggestions Panel */}
      {unusedSuggestions.length > 0 && (
        <section className="suggestions-panel">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <Sparkles size={16} style={{ color: 'var(--primary)' }} />
            Recommended {type === 'technical' ? 'Technical' : 'Non-Technical'} Skills
          </h3>
          <p>
            Click any suggestion to add it immediately at Intermediate level, then customize its
            proficiency anytime.
          </p>
          <div className="chip-list">
            {unusedSuggestions.map((sug) => (
              <button
                key={sug.skillName}
                type="button"
                className="chip clickable"
                onClick={() => handleQuickAddSuggestion(sug)}
              >
                <Plus size={13} />
                {sug.skillName}
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>· {sug.category}</span>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Add / Edit Modal */}
      <SkillFormModal
        isOpen={formOpen}
        onClose={() => {
          setFormOpen(false);
          setEditingSkill(null);
        }}
        onSubmit={handleSaveSkill}
        title={
          editingSkill
            ? `Edit ${type === 'technical' ? 'Technical' : 'Non-Technical'} Skill`
            : `Add ${type === 'technical' ? 'Technical' : 'Non-Technical'} Skill`
        }
        categories={categories}
        suggestions={suggestions}
        existingSkills={skills}
        initialSkill={editingSkill}
        saving={saving}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        title="Delete Skill"
        message={`Are you sure you want to remove "${deleteTarget?.skillName}" from your profile? You can always add it again later.`}
        confirmLabel="Yes, Delete"
        loading={deleting}
      />
    </DashboardLayout>
  );
};

export default SkillsManagerView;
