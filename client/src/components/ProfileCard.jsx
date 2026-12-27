import { Mail, Hash, GraduationCap, Building2, Camera, Trash2, Pencil } from 'lucide-react';
import Avatar from './Avatar';

const ProfileCard = ({
  student,
  isEditing,
  onStartEdit,
  onUploadAvatar,
  onRemoveAvatar,
  uploadingAvatar,
}) => {
  return (
    <div className="profile-hero-card">
      <div className="profile-cover" />
      <div className="profile-header-body">
        <div className="profile-avatar-block">
          <div className="profile-avatar-wrap">
            <Avatar src={student.profilePicture} name={student.name} size={96} />
            <label
              htmlFor="avatar-file-input"
              className="profile-avatar-upload-btn"
              title="Upload profile picture"
              style={{ cursor: uploadingAvatar ? 'wait' : 'pointer' }}
            >
              <Camera size={14} />
              <input
                id="avatar-file-input"
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                className="sr-only"
                disabled={uploadingAvatar}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) onUploadAvatar(file);
                  e.target.value = '';
                }}
              />
            </label>
          </div>
          <div className="profile-identity">
            <h2>{student.name}</h2>
            <div className="profile-identity-meta">
              <span>
                <Hash size={14} />
                {student.registerNumber}
              </span>
              <span>
                <GraduationCap size={14} />
                {student.department}
              </span>
              <span>
                <Building2 size={14} />
                {student.yearOfStudy}
              </span>
              <span>
                <Mail size={14} />
                {student.email}
              </span>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          {student.profilePicture && (
            <button
              type="button"
              className="btn btn-danger-soft btn-sm"
              onClick={onRemoveAvatar}
              disabled={uploadingAvatar}
            >
              <Trash2 size={14} />
              Remove Photo
            </button>
          )}
          {!isEditing && (
            <button type="button" className="btn btn-primary btn-sm" onClick={onStartEdit}>
              <Pencil size={14} />
              Edit Profile
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
