import { motion } from 'framer-motion';

const DashboardCard = ({
  label,
  value,
  subtext,
  icon: Icon,
  iconBg = 'var(--primary-soft)',
  iconColor = 'var(--primary)',
  onClick,
}) => {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.18 }}
      className="stat-card"
      onClick={onClick}
      style={onClick ? { cursor: 'pointer' } : undefined}
    >
      <div>
        <div className="stat-label">{label}</div>
        <div className="stat-value">{value}</div>
        {subtext && <div className="stat-sub">{subtext}</div>}
      </div>
      {Icon && (
        <div className="stat-icon" style={{ background: iconBg, color: iconColor }}>
          <Icon size={21} />
        </div>
      )}
    </motion.div>
  );
};

export default DashboardCard;
