const { PROFICIENCY_LEVELS, YEAR_OF_STUDY_OPTIONS } = require('../utils/constants');

const cleanString = (value) => {
  if (typeof value !== 'string') return '';
  // Remove control characters and trim whitespace
  return value.replace(/[\u0000-\u001F\u007F]/g, '').trim();
};

const cleanStringArray = (value, maxItems = 30, maxLen = 60) => {
  if (!Array.isArray(value)) return [];
  const seen = new Set();
  const result = [];

  for (const item of value) {
    if (typeof item !== 'string') continue;
    const cleaned = cleanString(item).slice(0, maxLen);
    if (!cleaned) continue;
    const key = cleaned.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      result.push(cleaned);
    }
    if (result.length >= maxItems) break;
  }

  return result;
};

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const validateRegister = (req, res, next) => {
  const errors = [];
  const name = cleanString(req.body.name);
  const registerNumber = cleanString(req.body.registerNumber).toUpperCase();
  const department = cleanString(req.body.department);
  const yearOfStudy = cleanString(req.body.yearOfStudy);
  const email = cleanString(req.body.email).toLowerCase();
  const password = typeof req.body.password === 'string' ? req.body.password : '';
  const confirmPassword =
    typeof req.body.confirmPassword === 'string' ? req.body.confirmPassword : undefined;

  if (!name || name.length < 2) errors.push('Student name must be at least 2 characters.');
  if (!registerNumber || registerNumber.length < 4 || !/^[A-Z0-9\-/]+$/.test(registerNumber)) {
    errors.push('Enter a valid register number (4-30 alphanumeric characters).');
  }
  if (!department || department.length < 2) errors.push('Please select or enter your department.');
  if (!YEAR_OF_STUDY_OPTIONS.includes(yearOfStudy)) {
    errors.push('Please select a valid year of study.');
  }
  if (!isValidEmail(email)) errors.push('Please enter a valid college email address.');
  if (password.length < 6) errors.push('Password must be at least 6 characters long.');
  if (confirmPassword !== undefined && password !== confirmPassword) {
    errors.push('Password and confirm password do not match.');
  }

  if (errors.length > 0) {
    return res.status(400).json({ success: false, message: errors[0], errors });
  }

  req.sanitized = {
    name,
    registerNumber,
    department,
    yearOfStudy,
    email,
    password,
    collegeName: cleanString(req.body.collegeName) || 'CoLearn Partner Institute of Technology',
  };
  next();
};

const validateLogin = (req, res, next) => {
  const email = cleanString(req.body.email).toLowerCase();
  const password = typeof req.body.password === 'string' ? req.body.password : '';
  const rememberMe = Boolean(req.body.rememberMe);

  if (!isValidEmail(email)) {
    return res.status(400).json({ success: false, message: 'Please enter a valid email address.' });
  }
  if (!password) {
    return res.status(400).json({ success: false, message: 'Please enter your password.' });
  }

  req.sanitized = { email, password, rememberMe };
  next();
};

const validateSkillPayload = (req, res, next) => {
  const skillName = cleanString(req.body.skillName);
  const category = cleanString(req.body.category) || 'Other';
  const proficiencyLevel = cleanString(req.body.proficiencyLevel);

  const errors = [];
  if (!skillName || skillName.length < 1 || skillName.length > 60) {
    errors.push('Skill name is required (1-60 characters).');
  }
  if (category.length > 40) {
    errors.push('Skill category cannot exceed 40 characters.');
  }
  if (!PROFICIENCY_LEVELS.includes(proficiencyLevel)) {
    errors.push('Proficiency level must be Beginner, Intermediate, or Advanced.');
  }

  if (errors.length > 0) {
    return res.status(400).json({ success: false, message: errors[0], errors });
  }

  req.sanitized = { skillName, category, proficiencyLevel };
  next();
};

module.exports = {
  cleanString,
  cleanStringArray,
  isValidEmail,
  validateRegister,
  validateLogin,
  validateSkillPayload,
};
