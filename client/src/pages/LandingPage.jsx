import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  UserCheck,
  Code2,
  Users,
  BarChart3,
  Compass,
  ShieldCheck,
  Layers,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import PublicLayout from '../layouts/PublicLayout';
import HeroVisual from '../components/HeroVisual';

const FEATURES = [
  {
    icon: UserCheck,
    title: 'Student Profile Management',
    description:
      'Maintain a verified academic and personal identity with department, year of study, register number, bio, career goals, and profile photo.',
    featured: true,
  },
  {
    icon: Code2,
    title: 'Technical Skill Management',
    description:
      'Catalog programming languages, frameworks, databases, and AI skills from smart suggestions or custom entries with duplicate protection.',
  },
  {
    icon: Users,
    title: 'Non-Technical Skill Management',
    description:
      'Document vital soft skills such as Communication, Leadership, Teamwork, Problem Solving, and Presentation Skills in organized cards.',
  },
  {
    icon: BarChart3,
    title: 'Skill Proficiency Tracking',
    description:
      'Classify every competency as Beginner, Intermediate, or Advanced and visualize your strengths using clean interactive analytics.',
  },
  {
    icon: Compass,
    title: 'Learning Interests',
    description:
      'Curate the domains you are excited to explore — from AI and Cloud Computing to Cybersecurity and UI/UX Design — plus custom topics.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure & Structured Data',
    description:
      'Built with JWT authentication, bcrypt password hashing, and MongoDB schemas designed cleanly for future CoLearn modules.',
  },
];

const STEPS = [
  {
    num: '01',
    title: 'Create Account',
    description:
      'Sign up with your college email, unique register number, department, and year of study in under a minute.',
  },
  {
    num: '02',
    title: 'Build Your Profile',
    description:
      'Upload a profile picture, write a concise bio, add contact details, and outline your career interests.',
  },
  {
    num: '03',
    title: 'Add Your Skills',
    description:
      'Organize technical and non-technical skills using curated suggestions or custom entries and set your proficiency.',
  },
  {
    num: '04',
    title: 'Track Your Growth',
    description:
      'Monitor profile completion, proficiency breakdowns, learning interests, and recent updates from your dashboard.',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

const LandingPage = () => {
  return (
    <PublicLayout>
      {/* Hero Section */}
      <section id="home" className="hero-section">
        <div className="hero-grid-bg" aria-hidden="true" />
        <div className="container hero-layout">
          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              Module 1 · Student Profile &amp; Skill Management
            </div>

            <h1 className="hero-title">
              Learn Together. <br />
              <span className="text-gradient">Grow Together.</span>
            </h1>

            <p className="hero-description">
              Build your student profile, showcase your skills, and prepare for collaborative
              learning with CoLearn — a structured academic platform built for modern university
              students.
            </p>

            <div className="hero-actions">
              <Link to="/register" className="btn btn-primary btn-lg">
                Get Started
                <ArrowRight size={18} />
              </Link>
              <a href="#features" className="btn btn-secondary btn-lg">
                Explore Features
              </a>
            </div>

            <div className="hero-trust-row">
              <div className="hero-trust-item">
                <CheckCircle2 size={17} />
                Free for college students
              </div>
              <div className="hero-trust-item">
                <CheckCircle2 size={17} />
                Structured MongoDB persistence
              </div>
              <div className="hero-trust-item">
                <CheckCircle2 size={17} />
                JWT-secured student accounts
              </div>
            </div>
          </motion.div>

          <HeroVisual />
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="landing-section alt">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">
              <Sparkles size={13} />
              Core Capabilities
            </span>
            <h2>Everything you need to organize your student profile</h2>
            <p>
              Module 1 focuses exclusively on capturing accurate, structured student competencies so
              your academic strengths are easy to view, track, and update.
            </p>
          </div>

          <div className="features-grid">
            {FEATURES.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  className={`feature-card ${feature.featured ? 'featured' : ''}`}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.42, delay: index * 0.05 }}
                >
                  <div className="feature-icon">
                    <Icon size={23} />
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="landing-section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">
              <Layers size={13} />
              How It Works
            </span>
            <h2>Four simple steps to build your learning profile</h2>
            <p>
              From secure onboarding to interactive proficiency dashboards, CoLearn guides every
              student through a clean, effortless workflow.
            </p>
          </div>

          <div className="steps-grid">
            {STEPS.map((step, index) => (
              <motion.div
                key={step.num}
                className="step-card"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: index * 0.07 }}
              >
                <div className="step-number">{step.num}</div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About CoLearn Section */}
      <section id="about" className="landing-section alt">
        <div className="container about-grid">
          <div className="about-content">
            <span className="section-eyebrow">
              <BookOpen size={13} />
              About CoLearn
            </span>
            <h2>Designed as the foundation for peer-to-peer learning</h2>
            <p>
              <strong>CoLearn – AI-Enabled Peer-to-Peer Collaborative Learning</strong> is a modular
              educational SaaS platform crafted as a final-year college capstone project.
            </p>
            <p>
              This release delivers <strong>Module 1: Student Profile &amp; Skill Management</strong>.
              It collects, validates, stores, and visualizes student academic details, technical and
              non-technical skills, proficiency levels, and learning interests — keeping the
              architecture clean and extensible for future collaborative modules.
            </p>

            <div className="about-highlights">
              <div className="about-highlight-item">
                <CheckCircle2 size={18} />
                <span>Duplicate-safe email &amp; register number validation</span>
              </div>
              <div className="about-highlight-item">
                <CheckCircle2 size={18} />
                <span>Automatic profile completion calculation</span>
              </div>
              <div className="about-highlight-item">
                <CheckCircle2 size={18} />
                <span>Custom + suggested technical &amp; soft skills</span>
              </div>
              <div className="about-highlight-item">
                <CheckCircle2 size={18} />
                <span>Light &amp; dark mode responsive dashboard</span>
              </div>
            </div>
          </div>

          <div className="about-visual-card">
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>Platform Architecture</h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginTop: 4 }}>
              Module 1 is active now. Future modules are planned separately outside this release.
            </p>

            <div className="roadmap-list">
              <div className="roadmap-item active">
                <div>
                  <div className="roadmap-item-title">Module 1: Student Profile &amp; Skill Management</div>
                  <div className="roadmap-item-sub">Auth · Profiles · Technical &amp; Soft Skills · Interests</div>
                </div>
                <span className="badge badge-advanced">Active</span>
              </div>
              <div className="roadmap-item">
                <div>
                  <div className="roadmap-item-title">Module 2: Fair Team Formation</div>
                  <div className="roadmap-item-sub">Planned for future development</div>
                </div>
                <span className="badge badge-neutral">Planned</span>
              </div>
              <div className="roadmap-item">
                <div>
                  <div className="roadmap-item-title">Module 3: Personalized Skill Matching</div>
                  <div className="roadmap-item-sub">Planned for future development</div>
                </div>
                <span className="badge badge-neutral">Planned</span>
              </div>
              <div className="roadmap-item">
                <div>
                  <div className="roadmap-item-title">Module 4: Peer Assessment &amp; Tracking</div>
                  <div className="roadmap-item-sub">Planned for future development</div>
                </div>
                <span className="badge badge-neutral">Planned</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="landing-section">
        <div className="container">
          <div className="cta-banner">
            <h2>Ready to build your CoLearn profile?</h2>
            <p>
              Create your student account in seconds, organize your skills with clear proficiency
              levels, and keep your academic growth dashboard up to date.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
              <Link to="/register" className="btn btn-white btn-lg">
                Create Free Student Account
                <ArrowRight size={17} />
              </Link>
              <Link to="/login" className="btn btn-banner-glass btn-lg">
                Sign In to Dashboard
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};

export default LandingPage;
