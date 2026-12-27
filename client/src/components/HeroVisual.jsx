import { motion } from 'framer-motion';
import { Award, Code2, Sparkles, TrendingUp } from 'lucide-react';

const HeroVisual = () => {
  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="hero-orb hero-orb-1" />
      <div className="hero-orb hero-orb-2" />

      <motion.div
        className="visual-float-card visual-float-top"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div
          className="visual-float-icon"
          style={{ background: 'var(--success-soft)', color: 'var(--success)' }}
        >
          <TrendingUp size={17} />
        </div>
        <div>
          <div style={{ fontSize: '0.78rem', fontWeight: 700 }}>Profile Verified</div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>12 Skills Organized</div>
        </div>
      </motion.div>

      <motion.div
        className="visual-main-card"
        initial={{ opacity: 0, y: 24, rotate: -1 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="visual-card-header">
          <div className="visual-profile-row">
            <div className="visual-avatar">AS</div>
            <div>
              <div className="visual-name">Aarav Sharma</div>
              <div className="visual-meta">B.E. CSE · 4th Year · 22CSE1042</div>
            </div>
          </div>
          <span className="badge badge-primary">
            <Sparkles size={11} />
            Live Preview
          </span>
        </div>

        <div className="visual-progress-block">
          <div className="visual-progress-top">
            <span>Profile Completion</span>
            <span style={{ color: 'var(--primary)' }}>92%</span>
          </div>
          <div className="visual-progress-bar">
            <motion.div
              className="visual-progress-fill"
              initial={{ width: 0 }}
              animate={{ width: '92%' }}
              transition={{ duration: 1.1, delay: 0.3, ease: 'easeOut' }}
            />
          </div>
        </div>

        <div className="visual-skill-list">
          <div className="visual-skill-row">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <Code2 size={15} style={{ color: 'var(--primary)' }} />
              React.js &amp; JavaScript
            </span>
            <span className="badge badge-advanced">Advanced</span>
          </div>
          <div className="visual-skill-row">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <Code2 size={15} style={{ color: 'var(--secondary)' }} />
              Node.js &amp; MongoDB
            </span>
            <span className="badge badge-intermediate">Intermediate</span>
          </div>
          <div className="visual-skill-row">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <Award size={15} style={{ color: 'var(--info)' }} />
              Machine Learning
            </span>
            <span className="badge badge-beginner">Beginner</span>
          </div>
        </div>

        <div style={{ marginTop: 16 }}>
          <div style={{ fontSize: '0.73rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: 8 }}>
            LEARNING INTERESTS
          </div>
          <div className="chip-list">
            <span className="chip selected" style={{ fontSize: '0.74rem', padding: '4px 10px' }}>
              Artificial Intelligence
            </span>
            <span className="chip selected" style={{ fontSize: '0.74rem', padding: '4px 10px' }}>
              Cloud Computing
            </span>
            <span className="chip" style={{ fontSize: '0.74rem', padding: '4px 10px' }}>
              UI/UX Design
            </span>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="visual-float-card visual-float-bottom"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div
          className="visual-float-icon"
          style={{ background: 'var(--primary-soft)', color: 'var(--primary)' }}
        >
          <Award size={17} />
        </div>
        <div>
          <div style={{ fontSize: '0.78rem', fontWeight: 700 }}>Soft Skills Active</div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Leadership · Teamwork</div>
        </div>
      </motion.div>
    </div>
  );
};

export default HeroVisual;
