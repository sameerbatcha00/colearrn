import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  Layers,
  Code2,
  Users,
  CheckCircle2,
  Circle,
  ArrowRight,
  Compass,
  Clock,
  GraduationCap,
  Hash,
  UserPen,
  Plus,
} from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import DashboardCard from '../components/DashboardCard';
import ProgressIndicator from '../components/ProgressIndicator';
import EmptyState from '../components/EmptyState';
import { DashboardSkeleton } from '../components/SkeletonLoader';
import { useAuth } from '../hooks/useAuth';
import { formatRelativeTime } from '../utils/formatters';

const PROFICIENCY_COLORS = {
  Beginner: '#2563EB',
  Intermediate: '#D97706',
  Advanced: '#16A34A',
};

const DashboardPage = () => {
  const { student, refreshProfile } = useAuth();
  const navigate = useNavigate();
  const [fetching, setFetching] = useState(false);
  const [showAllChecklist, setShowAllChecklist] = useState(false);

  useEffect(() => {
    let active = true;
    const sync = async () => {
      setFetching(true);
      await refreshProfile();
      if (active) setFetching(false);
    };
    sync();
    return () => {
      active = false;
    };
  }, [refreshProfile]);

  if (!student || (fetching && !student.stats)) {
    return (
      <DashboardLayout>
        <DashboardSkeleton />
      </DashboardLayout>
    );
  }

  const stats = student.stats || {
    totalSkills: 0,
    technicalCount: 0,
    nonTechnicalCount: 0,
    interestsCount: 0,
    proficiencyCounts: { Beginner: 0, Intermediate: 0, Advanced: 0 },
    technicalByProficiency: { Beginner: 0, Intermediate: 0, Advanced: 0 },
    nonTechnicalByProficiency: { Beginner: 0, Intermediate: 0, Advanced: 0 },
    profileCompletion: { percentage: 0, completedCount: 0, totalItems: 0, checklist: [] },
  };

  const completion = stats.profileCompletion;
  const barChartData = [
    {
      level: 'Beginner',
      Technical: stats.technicalByProficiency.Beginner,
      'Non-Technical': stats.nonTechnicalByProficiency.Beginner,
    },
    {
      level: 'Intermediate',
      Technical: stats.technicalByProficiency.Intermediate,
      'Non-Technical': stats.nonTechnicalByProficiency.Intermediate,
    },
    {
      level: 'Advanced',
      Technical: stats.technicalByProficiency.Advanced,
      'Non-Technical': stats.nonTechnicalByProficiency.Advanced,
    },
  ];

  const pieData = [
    { name: 'Beginner', value: stats.proficiencyCounts.Beginner, color: PROFICIENCY_COLORS.Beginner },
    {
      name: 'Intermediate',
      value: stats.proficiencyCounts.Intermediate,
      color: PROFICIENCY_COLORS.Intermediate,
    },
    { name: 'Advanced', value: stats.proficiencyCounts.Advanced, color: PROFICIENCY_COLORS.Advanced },
  ].filter((d) => d.value > 0);

  const recentUpdates = student.recentUpdates || [];
  const learningInterests = student.learningInterests || [];

  const totalForPercent = Math.max(stats.totalSkills, 1);

  return (
    <DashboardLayout>
      {/* A. Welcome Section */}
      <section className="welcome-banner">
        <div className="welcome-banner-text">
          <h1>Welcome back, {student.name}!</h1>
          <p>
            Track your academic profile, manage technical and non-technical skills, and keep your
            learning interests organized inside CoLearn.
          </p>
          <div className="welcome-meta-pills">
            <span className="welcome-pill">
              <Hash size={13} />
              {student.registerNumber}
            </span>
            <span className="welcome-pill">
              <GraduationCap size={13} />
              {student.department}
            </span>
            <span className="welcome-pill">{student.yearOfStudy}</span>
          </div>
        </div>
        <div className="welcome-banner-actions">
          <Link to="/skills/technical" className="btn btn-banner-white btn-sm">
            <Plus size={15} />
            Add Skill
          </Link>
          <Link to="/profile/edit" className="btn btn-banner-glass btn-sm">
            <UserPen size={15} />
            Edit Profile
          </Link>
        </div>
      </section>

      {/* C. Statistics Cards */}
      <section className="stats-grid" aria-label="Profile statistics">
        <DashboardCard
          label="Total Skills"
          value={stats.totalSkills}
          subtext={`${stats.interestsCount} learning interests`}
          icon={Layers}
          iconBg="var(--primary-soft)"
          iconColor="var(--primary)"
          onClick={() => navigate('/skills/technical')}
        />
        <DashboardCard
          label="Technical Skills"
          value={stats.technicalCount}
          subtext={`${stats.technicalByProficiency.Advanced} advanced`}
          icon={Code2}
          iconBg="var(--info-soft)"
          iconColor="var(--info)"
          onClick={() => navigate('/skills/technical')}
        />
        <DashboardCard
          label="Non-Technical Skills"
          value={stats.nonTechnicalCount}
          subtext={`${stats.nonTechnicalByProficiency.Advanced} advanced`}
          icon={Users}
          iconBg="var(--secondary-soft)"
          iconColor="var(--secondary)"
          onClick={() => navigate('/skills/non-technical')}
        />
        <DashboardCard
          label="Profile Completion"
          value={`${completion.percentage}%`}
          subtext={`${completion.completedCount}/${completion.totalItems} sections done`}
          icon={CheckCircle2}
          iconBg="var(--success-soft)"
          iconColor="var(--success)"
          onClick={() => navigate('/profile/edit')}
        />
      </section>

      {/* D. Skills Overview + B. Profile Completion Card */}
      <section className="dashboard-grid-2">
        <div className="card card-padded">
          <div className="section-card-header">
            <div>
              <h2 className="section-card-title">Skills Overview</h2>
              <p className="section-card-sub">
                Technical vs. non-technical skills grouped by proficiency level
              </p>
            </div>
            <Link to="/skills/technical" className="btn btn-soft btn-sm">
              Manage Skills
              <ArrowRight size={14} />
            </Link>
          </div>

          {stats.totalSkills === 0 ? (
            <EmptyState
              icon={Code2}
              title="No skills added yet"
              description="Add your first technical or non-technical skill to visualize your competency chart."
              actionLabel="Add Technical Skill"
              onAction={() => navigate('/skills/technical')}
            />
          ) : (
            <div style={{ width: '100%', height: 270 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barChartData} margin={{ top: 10, right: 12, left: -18, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                  <XAxis
                    dataKey="level"
                    tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
                    axisLine={{ stroke: 'var(--border)' }}
                    tickLine={false}
                  />
                  <YAxis
                    allowDecimals={false}
                    tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      background: 'var(--surface)',
                      border: '1px solid var(--border)',
                      borderRadius: 10,
                      fontSize: 13,
                      boxShadow: 'var(--shadow-md)',
                    }}
                    labelStyle={{ color: 'var(--text-main)', fontWeight: 600 }}
                    itemStyle={{ color: 'var(--text-main)' }}
                  />
                  <Bar dataKey="Technical" fill="#5145E5" radius={[6, 6, 0, 0]} maxBarSize={42} />
                  <Bar dataKey="Non-Technical" fill="#8B5CF6" radius={[6, 6, 0, 0]} maxBarSize={42} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}

          <div style={{ display: 'flex', gap: 18, marginTop: 12, justifyContent: 'center', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 10, height: 10, borderRadius: 3, background: '#5145E5' }} />
              Technical ({stats.technicalCount})
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 10, height: 10, borderRadius: 3, background: '#8B5CF6' }} />
              Non-Technical ({stats.nonTechnicalCount})
            </span>
          </div>
        </div>

        {/* B. Profile Completion Card */}
        <div className="card card-padded">
          <div className="section-card-header" style={{ marginBottom: 12 }}>
            <div>
              <h2 className="section-card-title">Profile Completion</h2>
              <p className="section-card-sub">Keep your profile comprehensive</p>
            </div>
          </div>

          <div className="completion-layout">
            <ProgressIndicator percentage={completion.percentage} size={132} strokeWidth={11} />

            <div className="checklist">
              {[...completion.checklist]
                .sort((a, b) => Number(a.completed) - Number(b.completed))
                .slice(0, showAllChecklist ? completion.checklist.length : 5)
                .map((item) => (
                <Link key={item.key} to={item.route} className="checklist-item">
                  <span className="checklist-left">
                    {item.completed ? (
                      <CheckCircle2 size={15} className="checklist-done" />
                    ) : (
                      <Circle size={15} className="checklist-pending" />
                    )}
                    <span
                      style={{
                        color: item.completed ? 'var(--text-secondary)' : 'var(--text-main)',
                        textDecoration: item.completed ? 'line-through' : 'none',
                      }}
                    >
                      {item.label}
                    </span>
                  </span>
                  <span style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                    +{item.weight}%
                  </span>
                </Link>
              ))}
              {completion.checklist.length > 5 && (
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  style={{ width: '100%' }}
                  onClick={() => setShowAllChecklist((prev) => !prev)}
                >
                  {showAllChecklist
                    ? 'Show fewer items'
                    : `View all ${completion.checklist.length} checklist items`}
                </button>
              )}
              {completion.percentage < 100 && (
                <Link
                  to="/profile/edit"
                  className="btn btn-soft btn-sm"
                  style={{ width: '100%', marginTop: 4 }}
                >
                  Complete Missing Details
                  <ArrowRight size={14} />
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* E. Skill Proficiency Overview + F. Learning Interests */}
      <section className="dashboard-grid-equal">
        <div className="card card-padded">
          <div className="section-card-header">
            <div>
              <h2 className="section-card-title">Skill Proficiency Overview</h2>
              <p className="section-card-sub">
                Distribution across Beginner, Intermediate &amp; Advanced
              </p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: pieData.length > 0 ? '140px 1fr' : '1fr', gap: 20, alignItems: 'center' }}>
            {pieData.length > 0 && (
              <div style={{ width: 140, height: 140, margin: '0 auto' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={42}
                      outerRadius={64}
                      paddingAngle={3}
                    >
                      {pieData.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} stroke="none" />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        background: 'var(--surface)',
                        border: '1px solid var(--border)',
                        borderRadius: 8,
                        fontSize: 12,
                      }}
                      labelStyle={{ color: 'var(--text-main)', fontWeight: 600 }}
                      itemStyle={{ color: 'var(--text-main)' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}

            <div className="proficiency-rows">
              {['Beginner', 'Intermediate', 'Advanced'].map((level) => {
                const count = stats.proficiencyCounts[level] || 0;
                const pct = stats.totalSkills > 0 ? Math.round((count / totalForPercent) * 100) : 0;
                return (
                  <div key={level}>
                    <div className="proficiency-row-header">
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                        <span
                          style={{
                            width: 9,
                            height: 9,
                            borderRadius: '50%',
                            background: PROFICIENCY_COLORS[level],
                          }}
                        />
                        {level}
                      </span>
                      <span style={{ color: 'var(--text-secondary)' }}>
                        {count} skill{count === 1 ? '' : 's'} ({pct}%)
                      </span>
                    </div>
                    <div className="progress-track">
                      <div
                        className="progress-fill"
                        style={{ width: `${pct}%`, background: PROFICIENCY_COLORS[level] }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* F. Learning Interests */}
        <div className="card card-padded">
          <div className="section-card-header">
            <div>
              <h2 className="section-card-title">Learning Interests</h2>
              <p className="section-card-sub">
                {learningInterests.length} selected domain{learningInterests.length === 1 ? '' : 's'}
              </p>
            </div>
            <Link to="/interests" className="btn btn-soft btn-sm">
              Update
              <ArrowRight size={14} />
            </Link>
          </div>

          {learningInterests.length === 0 ? (
            <EmptyState
              icon={Compass}
              title="No learning interests selected"
              description="Choose topics like AI, Web Development, or Cybersecurity to personalize your profile."
              actionLabel="Choose Interests"
              onAction={() => navigate('/interests')}
            />
          ) : (
            <div className="chip-list">
              {learningInterests.map((interest) => (
                <span key={interest} className="chip selected">
                  {interest}
                </span>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* G. Recent Profile Updates */}
      <section className="card card-padded">
        <div className="section-card-header">
          <div>
            <h2 className="section-card-title">Recent Profile Updates</h2>
            <p className="section-card-sub">Latest activity recorded in your student profile</p>
          </div>
          <Clock size={18} style={{ color: 'var(--text-muted)' }} />
        </div>

        {recentUpdates.length === 0 ? (
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            No updates recorded yet. Start by editing your profile or adding skills!
          </p>
        ) : (
          <div className="activity-list">
            {recentUpdates.slice(0, 6).map((item, idx) => (
              <div key={item._id || idx} className="activity-item">
                <span className="activity-dot" />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="activity-title">{item.action}</div>
                  {item.detail && <div className="activity-detail">{item.detail}</div>}
                </div>
                <span className="activity-time">{formatRelativeTime(item.timestamp)}</span>
              </div>
            ))}
          </div>
        )}
      </section>
    </DashboardLayout>
  );
};

export default DashboardPage;
