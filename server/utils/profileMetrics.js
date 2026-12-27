/**
 * Calculates profile completion percentage, checklist breakdown, and dashboard statistics
 * solely from the authenticated student's MongoDB document.
 */
const calculateProfileCompletion = (student) => {
  const techCount = Array.isArray(student.technicalSkills) ? student.technicalSkills.length : 0;
  const nonTechCount = Array.isArray(student.nonTechnicalSkills)
    ? student.nonTechnicalSkills.length
    : 0;
  const interestCount = Array.isArray(student.learningInterests)
    ? student.learningInterests.length
    : 0;
  const careerCount = Array.isArray(student.careerInterests) ? student.careerInterests.length : 0;

  const items = [
    {
      key: 'basicInfo',
      label: 'Basic account & academic identity',
      weight: 30,
      completed: Boolean(
        student.name &&
          student.registerNumber &&
          student.email &&
          student.department &&
          student.yearOfStudy
      ),
      route: '/profile',
    },
    {
      key: 'collegeName',
      label: 'Add college name',
      weight: 5,
      completed: Boolean(student.collegeName && student.collegeName.trim().length >= 3),
      route: '/profile/edit',
    },
    {
      key: 'phone',
      label: 'Add phone number',
      weight: 5,
      completed: Boolean(student.phone && student.phone.trim().length >= 7),
      route: '/profile/edit',
    },
    {
      key: 'profilePicture',
      label: 'Upload a profile picture',
      weight: 10,
      completed: Boolean(student.profilePicture && student.profilePicture.trim().length > 0),
      route: '/profile/edit',
    },
    {
      key: 'bio',
      label: 'Write a short bio',
      weight: 10,
      completed: Boolean(student.bio && student.bio.trim().length >= 15),
      route: '/profile/edit',
    },
    {
      key: 'careerInterests',
      label: 'Add career interests',
      weight: 5,
      completed: careerCount >= 1,
      route: '/profile/edit',
    },
    {
      key: 'technicalSkills',
      label: techCount >= 3 ? 'Add 3+ technical skills' : `Add technical skills (${techCount}/3)`,
      weight: 15,
      earned: techCount >= 3 ? 15 : techCount >= 1 ? 10 : 0,
      completed: techCount >= 3,
      route: '/skills/technical',
    },
    {
      key: 'nonTechnicalSkills',
      label:
        nonTechCount >= 2
          ? 'Add 2+ non-technical skills'
          : `Add non-technical skills (${nonTechCount}/2)`,
      weight: 10,
      earned: nonTechCount >= 2 ? 10 : nonTechCount >= 1 ? 5 : 0,
      completed: nonTechCount >= 2,
      route: '/skills/non-technical',
    },
    {
      key: 'learningInterests',
      label:
        interestCount >= 3
          ? 'Select 3+ learning interests'
          : `Select learning interests (${interestCount}/3)`,
      weight: 10,
      earned: interestCount >= 3 ? 10 : interestCount >= 1 ? 5 : 0,
      completed: interestCount >= 3,
      route: '/interests',
    },
  ];

  const totalScore = items.reduce((sum, item) => {
    if (typeof item.earned === 'number') return sum + item.earned;
    return sum + (item.completed ? item.weight : 0);
  }, 0);

  return {
    percentage: Math.min(100, Math.round(totalScore)),
    completedCount: items.filter((i) => i.completed).length,
    totalItems: items.length,
    checklist: items.map(({ key, label, weight, completed, route }) => ({
      key,
      label,
      weight,
      completed,
      route,
    })),
  };
};

const calculateSkillStats = (student) => {
  const technicalSkills = Array.isArray(student.technicalSkills) ? student.technicalSkills : [];
  const nonTechnicalSkills = Array.isArray(student.nonTechnicalSkills)
    ? student.nonTechnicalSkills
    : [];
  const allSkills = [...technicalSkills, ...nonTechnicalSkills];

  const proficiencyCounts = {
    Beginner: 0,
    Intermediate: 0,
    Advanced: 0,
  };

  allSkills.forEach((skill) => {
    if (proficiencyCounts[skill.proficiencyLevel] !== undefined) {
      proficiencyCounts[skill.proficiencyLevel] += 1;
    }
  });

  const technicalByProficiency = { Beginner: 0, Intermediate: 0, Advanced: 0 };
  technicalSkills.forEach((s) => {
    if (technicalByProficiency[s.proficiencyLevel] !== undefined) {
      technicalByProficiency[s.proficiencyLevel] += 1;
    }
  });

  const nonTechnicalByProficiency = { Beginner: 0, Intermediate: 0, Advanced: 0 };
  nonTechnicalSkills.forEach((s) => {
    if (nonTechnicalByProficiency[s.proficiencyLevel] !== undefined) {
      nonTechnicalByProficiency[s.proficiencyLevel] += 1;
    }
  });

  const categoryBreakdownMap = {};
  technicalSkills.forEach((s) => {
    categoryBreakdownMap[s.category] = (categoryBreakdownMap[s.category] || 0) + 1;
  });

  const categoryBreakdown = Object.entries(categoryBreakdownMap)
    .map(([category, count]) => ({ category, count }))
    .sort((a, b) => b.count - a.count);

  const completion = calculateProfileCompletion(student);

  return {
    totalSkills: allSkills.length,
    technicalCount: technicalSkills.length,
    nonTechnicalCount: nonTechnicalSkills.length,
    interestsCount: Array.isArray(student.learningInterests)
      ? student.learningInterests.length
      : 0,
    proficiencyCounts,
    technicalByProficiency,
    nonTechnicalByProficiency,
    categoryBreakdown,
    profileCompletion: completion,
  };
};

const sanitizeStudent = (studentDoc) => {
  const student = typeof studentDoc.toObject === 'function' ? studentDoc.toObject() : { ...studentDoc };
  delete student.password;
  delete student.resetPasswordToken;
  delete student.resetPasswordExpires;
  delete student.__v;

  const stats = calculateSkillStats(student);

  return {
    ...student,
    profileCompletion: stats.profileCompletion.percentage,
    stats,
  };
};

const appendActivity = (student, { action, category, detail }) => {
  if (!Array.isArray(student.recentUpdates)) {
    student.recentUpdates = [];
  }
  student.recentUpdates.unshift({
    action,
    category,
    detail,
    timestamp: new Date(),
  });
  if (student.recentUpdates.length > 20) {
    student.recentUpdates = student.recentUpdates.slice(0, 20);
  }
};

const appendNotification = (student, { title, message, type = 'info' }) => {
  if (!Array.isArray(student.notifications)) {
    student.notifications = [];
  }
  student.notifications.unshift({
    title,
    message,
    type,
    read: false,
    createdAt: new Date(),
  });
  if (student.notifications.length > 15) {
    student.notifications = student.notifications.slice(0, 15);
  }
};

module.exports = {
  calculateProfileCompletion,
  calculateSkillStats,
  sanitizeStudent,
  appendActivity,
  appendNotification,
};
