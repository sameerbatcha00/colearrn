import { useId } from 'react';

const ProgressIndicator = ({
  percentage = 0,
  size = 136,
  strokeWidth = 11,
  label = 'Complete',
}) => {
  const reactId = useId();
  const safePercent = Math.max(0, Math.min(100, Math.round(percentage)));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (safePercent / 100) * circumference;

  const gradientId = `colearn-ring-${reactId.replace(/[:]/g, '')}`;
  const isComplete = safePercent === 100;

  return (
    <div
      style={{
        position: 'relative',
        width: size,
        height: size,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      role="progressbar"
      aria-valuenow={safePercent}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={isComplete ? '#16A34A' : '#5145E5'} />
            <stop offset="100%" stopColor={isComplete ? '#22C55E' : '#8B5CF6'} />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--border)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 650ms cubic-bezier(0.22, 1, 0.36, 1)' }}
        />
      </svg>
      <div
        style={{
          position: 'absolute',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: size >= 120 ? '1.85rem' : '1.25rem',
            fontWeight: 800,
            color: 'var(--text-main)',
            lineHeight: 1.05,
          }}
        >
          {safePercent}%
        </span>
        {label && (
          <span
            style={{
              fontSize: '0.72rem',
              fontWeight: 600,
              color: isComplete ? 'var(--success)' : 'var(--text-secondary)',
              marginTop: 3,
            }}
          >
            {isComplete ? 'All set!' : label}
          </span>
        )}
      </div>
    </div>
  );
};

export default ProgressIndicator;
