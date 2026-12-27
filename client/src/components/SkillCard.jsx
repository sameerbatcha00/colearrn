import { motion } from 'framer-motion';
import { Code2, Users, Pencil, Trash2 } from 'lucide-react';
import { PROFICIENCY_META } from '../utils/constants';

const SkillCard = ({ skill, type = 'technical', onEdit, onDelete }) => {
  const meta = PROFICIENCY_META[skill.proficiencyLevel] || PROFICIENCY_META.Beginner;
  const Icon = type === 'technical' ? Code2 : Users;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.2 }}
      className="skill-card"
    >
      <div className="skill-card-top">
        <div style={{ display: 'flex', alignItems: 'center', gap: 11, minWidth: 0 }}>
          <div
            className="skill-card-icon"
            style={
              type === 'non-technical'
                ? { background: 'var(--secondary-soft)', color: 'var(--secondary)' }
                : undefined
            }
          >
            <Icon size={18} />
          </div>
          <div style={{ minWidth: 0 }}>
            <div className="skill-card-name" title={skill.skillName}>
              {skill.skillName}
            </div>
            <div className="skill-card-category">{skill.category}</div>
          </div>
        </div>
        <div className="skill-card-actions">
          <button
            type="button"
            className="btn-icon"
            style={{ width: 32, height: 32 }}
            onClick={() => onEdit(skill)}
            title={`Edit ${skill.skillName}`}
            aria-label={`Edit ${skill.skillName}`}
          >
            <Pencil size={14} />
          </button>
          <button
            type="button"
            className="btn-icon"
            style={{ width: 32, height: 32, color: 'var(--danger)' }}
            onClick={() => onDelete(skill)}
            title={`Delete ${skill.skillName}`}
            aria-label={`Delete ${skill.skillName}`}
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      <div className="skill-card-footer">
        <div className="skill-meter-meta">
          <span className={`badge ${meta.badgeClass}`}>{meta.label}</span>
          <span>{meta.percent}%</span>
        </div>
        <div className="progress-track">
          <div
            className="progress-fill"
            style={{
              width: `${meta.percent}%`,
              background: meta.color,
            }}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default SkillCard;
