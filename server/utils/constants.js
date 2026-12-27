const PROFICIENCY_LEVELS = ['Beginner', 'Intermediate', 'Advanced'];

const YEAR_OF_STUDY_OPTIONS = [
  '1st Year',
  '2nd Year',
  '3rd Year',
  '4th Year',
  '5th Year',
  'Postgraduate',
];

const DEPARTMENTS = [
  'Computer Science and Engineering',
  'Information Technology',
  'Artificial Intelligence and Data Science',
  'Electronics and Communication Engineering',
  'Electrical and Electronics Engineering',
  'Mechanical Engineering',
  'Civil Engineering',
  'Biomedical Engineering',
  'Cyber Security',
  'Computer Applications (BCA / MCA)',
];

const DEFAULT_TECHNICAL_SKILLS = [
  { skillName: 'Java', category: 'Programming' },
  { skillName: 'Python', category: 'Programming' },
  { skillName: 'JavaScript', category: 'Programming' },
  { skillName: 'HTML', category: 'Frontend' },
  { skillName: 'CSS', category: 'Frontend' },
  { skillName: 'React.js', category: 'Frontend' },
  { skillName: 'Node.js', category: 'Backend' },
  { skillName: 'Database Management', category: 'Database' },
  { skillName: 'SQL', category: 'Database' },
  { skillName: 'Machine Learning', category: 'AI & ML' },
  { skillName: 'Data Structures', category: 'Core CS' },
  { skillName: 'Web Development', category: 'Full Stack' },
];

const TECHNICAL_CATEGORIES = [
  'Programming',
  'Frontend',
  'Backend',
  'Full Stack',
  'Database',
  'AI & ML',
  'Core CS',
  'Mobile Development',
  'Cloud & DevOps',
  'Cybersecurity',
  'Data Science',
  'Tools & Frameworks',
  'Other',
];

const DEFAULT_NON_TECHNICAL_SKILLS = [
  { skillName: 'Communication', category: 'Communication' },
  { skillName: 'Leadership', category: 'Leadership' },
  { skillName: 'Teamwork', category: 'Collaboration' },
  { skillName: 'Problem Solving', category: 'Analytical' },
  { skillName: 'Time Management', category: 'Productivity' },
  { skillName: 'Creativity', category: 'Creative' },
  { skillName: 'Critical Thinking', category: 'Analytical' },
  { skillName: 'Adaptability', category: 'Personal' },
  { skillName: 'Decision Making', category: 'Leadership' },
  { skillName: 'Presentation Skills', category: 'Communication' },
];

const NON_TECHNICAL_CATEGORIES = [
  'Communication',
  'Leadership',
  'Collaboration',
  'Analytical',
  'Productivity',
  'Creative',
  'Personal',
  'Management',
  'Other',
];

const DEFAULT_LEARNING_INTERESTS = [
  'Artificial Intelligence',
  'Machine Learning',
  'Web Development',
  'Mobile App Development',
  'Cybersecurity',
  'Cloud Computing',
  'Data Science',
  'Software Testing',
  'UI/UX Design',
  'Internet of Things',
  'Blockchain',
  'Data Analytics',
];

module.exports = {
  PROFICIENCY_LEVELS,
  YEAR_OF_STUDY_OPTIONS,
  DEPARTMENTS,
  DEFAULT_TECHNICAL_SKILLS,
  TECHNICAL_CATEGORIES,
  DEFAULT_NON_TECHNICAL_SKILLS,
  NON_TECHNICAL_CATEGORIES,
  DEFAULT_LEARNING_INTERESTS,
};
