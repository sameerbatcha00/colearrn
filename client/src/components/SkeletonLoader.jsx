export const DashboardSkeleton = () => (
  <div>
    <div className="skeleton" style={{ height: 148, marginBottom: 24, borderRadius: 18 }} />
    <div className="stats-grid">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="skeleton" style={{ height: 112, borderRadius: 14 }} />
      ))}
    </div>
    <div className="dashboard-grid-2">
      <div className="skeleton" style={{ height: 320, borderRadius: 14 }} />
      <div className="skeleton" style={{ height: 320, borderRadius: 14 }} />
    </div>
  </div>
);

export const SkillsSkeleton = () => (
  <div className="skills-grid">
    {[1, 2, 3, 4, 5, 6].map((i) => (
      <div key={i} className="skeleton" style={{ height: 158, borderRadius: 14 }} />
    ))}
  </div>
);

export const ProfileSkeleton = () => (
  <div>
    <div className="skeleton" style={{ height: 220, marginBottom: 22, borderRadius: 18 }} />
    <div className="dashboard-grid-equal">
      <div className="skeleton" style={{ height: 260, borderRadius: 14 }} />
      <div className="skeleton" style={{ height: 260, borderRadius: 14 }} />
    </div>
  </div>
);
