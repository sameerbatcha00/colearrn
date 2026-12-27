import { useEffect, useState } from 'react';
import { getInitials, getAvatarUrl } from '../utils/formatters';

const Avatar = ({ src, name = '', size = 40, fontSize, className = '' }) => {
  const [imgError, setImgError] = useState(false);
  const url = getAvatarUrl(src);
  const computedFont = fontSize || `${Math.max(11, Math.round(size * 0.36))}px`;

  useEffect(() => {
    setImgError(false);
  }, [src]);

  if (url && !imgError) {
    return (
      <img
        src={url}
        alt={name || 'Student avatar'}
        className={`avatar ${className}`}
        style={{ width: size, height: size }}
        onError={() => setImgError(true)}
      />
    );
  }

  return (
    <div
      className={`avatar ${className}`}
      style={{ width: size, height: size, fontSize: computedFont }}
      aria-label={name || 'Student avatar'}
    >
      {getInitials(name)}
    </div>
  );
};

export default Avatar;
