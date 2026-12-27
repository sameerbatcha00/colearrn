export const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());

export const validateRegisterForm = (data) => {
  const errors = {};
  if (!data.name || data.name.trim().length < 2) {
    errors.name = 'Full name must be at least 2 characters.';
  }
  const regNo = String(data.registerNumber || '').trim().toUpperCase();
  if (!regNo || regNo.length < 4 || !/^[A-Z0-9\-/]+$/.test(regNo)) {
    errors.registerNumber = 'Enter a valid register number (letters, numbers, -, /).';
  }
  if (!data.department || data.department.trim().length < 2) {
    errors.department = 'Please select your department.';
  }
  if (!data.yearOfStudy) {
    errors.yearOfStudy = 'Please select your year of study.';
  }
  if (!isValidEmail(data.email)) {
    errors.email = 'Please enter a valid college email ID.';
  }
  if (!data.password || data.password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }
  if (data.password !== data.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match.';
  }
  return errors;
};

export const validateLoginForm = (data) => {
  const errors = {};
  if (!isValidEmail(data.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!data.password) {
    errors.password = 'Please enter your password.';
  }
  return errors;
};

export const validateProfileForm = (data) => {
  const errors = {};
  if (!data.name || data.name.trim().length < 2) {
    errors.name = 'Full name must be at least 2 characters.';
  }
  if (!data.department || data.department.trim().length < 2) {
    errors.department = 'Department is required.';
  }
  if (!data.yearOfStudy) {
    errors.yearOfStudy = 'Year of study is required.';
  }
  if (data.phone && !/^[0-9+\-\s()]{7,20}$/.test(data.phone.trim())) {
    errors.phone = 'Enter a valid phone number (7–20 digits).';
  }
  if (data.bio && data.bio.length > 500) {
    errors.bio = 'Bio cannot exceed 500 characters.';
  }
  return errors;
};

export const validateSkillForm = (data, existingSkills = [], editingId = null) => {
  const errors = {};
  const trimmedName = String(data.skillName || '').trim();
  if (!trimmedName) {
    errors.skillName = 'Skill name is required.';
  } else if (trimmedName.length > 60) {
    errors.skillName = 'Skill name cannot exceed 60 characters.';
  } else {
    const duplicate = existingSkills.some(
      (s) => s._id !== editingId && s.skillName.toLowerCase() === trimmedName.toLowerCase()
    );
    if (duplicate) {
      errors.skillName = `"${trimmedName}" already exists in your list.`;
    }
  }
  if (!data.category || !data.category.trim()) {
    errors.category = 'Please choose a category.';
  }
  if (!['Beginner', 'Intermediate', 'Advanced'].includes(data.proficiencyLevel)) {
    errors.proficiencyLevel = 'Select a valid proficiency level.';
  }
  return errors;
};
