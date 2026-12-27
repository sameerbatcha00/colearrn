const path = require('path');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

dotenv.config({ path: path.join(__dirname, '.env') });

const connectDB = require('../config/db');
const Student = require('../models/Student');

const seedDemoStudent = async () => {
  await connectDB();

  const demoEmail = 'aarav.sharma@colearn.edu';
  const existing = await Student.findOne({ email: demoEmail });

  if (existing) {
    console.log(`[Seed] Demo student already exists: ${demoEmail}`);
    await mongoose.disconnect();
    return;
  }

  const demoStudent = new Student({
    name: 'Aarav Sharma',
    registerNumber: '22CSE1042',
    department: 'Computer Science and Engineering',
    yearOfStudy: '4th Year',
    collegeName: 'National Institute of Technology & Sciences',
    email: demoEmail,
    password: 'Password@123',
    phone: '+91 98765 43210',
    bio: 'Final-year Computer Science student passionate about full-stack engineering, applied machine learning, and human-centered software design.',
    careerInterests: ['Full-Stack Developer', 'ML Engineer', 'Cloud Architect'],
    technicalSkills: [
      { skillName: 'React.js', category: 'Frontend', proficiencyLevel: 'Advanced' },
      { skillName: 'JavaScript', category: 'Programming', proficiencyLevel: 'Advanced' },
      { skillName: 'Node.js', category: 'Backend', proficiencyLevel: 'Intermediate' },
      { skillName: 'Python', category: 'Programming', proficiencyLevel: 'Advanced' },
      { skillName: 'SQL', category: 'Database', proficiencyLevel: 'Intermediate' },
      { skillName: 'Machine Learning', category: 'AI & ML', proficiencyLevel: 'Beginner' },
      { skillName: 'Data Structures', category: 'Core CS', proficiencyLevel: 'Intermediate' },
    ],
    nonTechnicalSkills: [
      { skillName: 'Communication', category: 'Communication', proficiencyLevel: 'Advanced' },
      { skillName: 'Problem Solving', category: 'Analytical', proficiencyLevel: 'Advanced' },
      { skillName: 'Leadership', category: 'Leadership', proficiencyLevel: 'Intermediate' },
      { skillName: 'Time Management', category: 'Productivity', proficiencyLevel: 'Intermediate' },
      { skillName: 'Presentation Skills', category: 'Communication', proficiencyLevel: 'Beginner' },
    ],
    learningInterests: [
      'Artificial Intelligence',
      'Web Development',
      'Cloud Computing',
      'Data Science',
      'UI/UX Design',
    ],
    recentUpdates: [
      {
        action: 'Updated Learning Interests',
        category: 'Interests',
        detail: '5 interests saved',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      },
      {
        action: 'Added Technical Skill',
        category: 'Technical Skill',
        detail: 'Machine Learning (Beginner)',
        timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
      },
      {
        action: 'Added Non-Technical Skill',
        category: 'Non-Technical Skill',
        detail: 'Presentation Skills (Beginner)',
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
      },
      {
        action: 'Profile Updated',
        category: 'Profile',
        detail: 'Updated Bio, Career Interests, Phone',
        timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      },
    ],
    notifications: [
      {
        title: 'Profile Milestone Reached',
        message: 'Great job! Your profile is 90% complete. Upload a profile photo to hit 100%.',
        type: 'success',
        read: false,
        createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
      },
      {
        title: 'Welcome to CoLearn!',
        message: 'Your Module 1 workspace is ready for organizing skills and learning interests.',
        type: 'info',
        read: true,
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      },
    ],
  });

  await demoStudent.save();
  console.log('[Seed] Created demo student:');
  console.log(`       Email: ${demoEmail}`);
  console.log('       Password: Password@123');

  await mongoose.disconnect();
};

seedDemoStudent().catch((error) => {
  console.error('[Seed] Failed:', error.message);
  process.exit(1);
});
