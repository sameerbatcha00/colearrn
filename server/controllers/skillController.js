const mongoose = require('mongoose');
const Student = require('../models/Student');
const { sanitizeStudent, appendActivity } = require('../utils/profileMetrics');

/**
 * Factory helper to keep technical & non-technical skill CRUD DRY,
 * isolated per authenticated student, and duplicate-safe.
 */
const createSkillHandlers = (fieldName, label, activityCategory) => {
  const getSkills = async (req, res, next) => {
    try {
      const student = await Student.findById(req.student._id);
      if (!student) {
        return res.status(404).json({ success: false, message: 'Student not found.' });
      }

      const skills = [...(student[fieldName] || [])].sort(
        (a, b) => new Date(b.updatedAt || b.createdAt) - new Date(a.updatedAt || a.createdAt)
      );

      res.status(200).json({
        success: true,
        count: skills.length,
        skills,
      });
    } catch (error) {
      next(error);
    }
  };

  const addSkill = async (req, res, next) => {
    try {
      const { skillName, category, proficiencyLevel } = req.sanitized;
      const student = await Student.findById(req.student._id);

      if (!student) {
        return res.status(404).json({ success: false, message: 'Student not found.' });
      }

      const duplicate = student[fieldName].some(
        (s) => s.skillName.toLowerCase() === skillName.toLowerCase()
      );
      if (duplicate) {
        return res.status(409).json({
          success: false,
          message: `"${skillName}" is already in your ${label.toLowerCase()}s.`,
        });
      }

      student[fieldName].push({ skillName, category, proficiencyLevel });
      const createdSkill = student[fieldName][student[fieldName].length - 1];

      appendActivity(student, {
        action: `Added ${label}`,
        category: activityCategory,
        detail: `${skillName} (${proficiencyLevel})`,
      });

      await student.save();

      res.status(201).json({
        success: true,
        message: `${skillName} added to your ${label.toLowerCase()}s.`,
        skill: createdSkill,
        skills: student[fieldName],
        student: sanitizeStudent(student),
      });
    } catch (error) {
      next(error);
    }
  };

  const updateSkill = async (req, res, next) => {
    try {
      const { skillId } = req.params;
      if (!mongoose.Types.ObjectId.isValid(skillId)) {
        return res.status(400).json({
          success: false,
          message: `Invalid ${label.toLowerCase()} ID format.`,
        });
      }
      const { skillName, category, proficiencyLevel } = req.sanitized;

      const student = await Student.findById(req.student._id);
      if (!student) {
        return res.status(404).json({ success: false, message: 'Student not found.' });
      }

      const skill = student[fieldName].id(skillId);
      if (!skill) {
        return res.status(404).json({
          success: false,
          message: `${label} not found in your profile.`,
        });
      }

      const duplicate = student[fieldName].some(
        (s) =>
          s._id.toString() !== skillId && s.skillName.toLowerCase() === skillName.toLowerCase()
      );
      if (duplicate) {
        return res.status(409).json({
          success: false,
          message: `Another ${label.toLowerCase()} named "${skillName}" already exists.`,
        });
      }

      skill.skillName = skillName;
      skill.category = category;
      skill.proficiencyLevel = proficiencyLevel;

      appendActivity(student, {
        action: `Updated ${label}`,
        category: activityCategory,
        detail: `${skillName} → ${proficiencyLevel}`,
      });

      await student.save();

      res.status(200).json({
        success: true,
        message: `${skillName} updated successfully.`,
        skill,
        skills: student[fieldName],
        student: sanitizeStudent(student),
      });
    } catch (error) {
      next(error);
    }
  };

  const deleteSkill = async (req, res, next) => {
    try {
      const { skillId } = req.params;
      if (!mongoose.Types.ObjectId.isValid(skillId)) {
        return res.status(400).json({
          success: false,
          message: `Invalid ${label.toLowerCase()} ID format.`,
        });
      }
      const student = await Student.findById(req.student._id);

      if (!student) {
        return res.status(404).json({ success: false, message: 'Student not found.' });
      }

      const skill = student[fieldName].id(skillId);
      if (!skill) {
        return res.status(404).json({
          success: false,
          message: `${label} not found in your profile.`,
        });
      }

      const removedName = skill.skillName;
      student[fieldName].pull({ _id: skillId });

      appendActivity(student, {
        action: `Removed ${label}`,
        category: activityCategory,
        detail: `Removed ${removedName}`,
      });

      await student.save();

      res.status(200).json({
        success: true,
        message: `${removedName} removed from your ${label.toLowerCase()}s.`,
        skills: student[fieldName],
        student: sanitizeStudent(student),
      });
    } catch (error) {
      next(error);
    }
  };

  return { getSkills, addSkill, updateSkill, deleteSkill };
};

const technicalHandlers = createSkillHandlers(
  'technicalSkills',
  'Technical Skill',
  'Technical Skill'
);

const nonTechnicalHandlers = createSkillHandlers(
  'nonTechnicalSkills',
  'Non-Technical Skill',
  'Non-Technical Skill'
);

module.exports = {
  getTechnicalSkills: technicalHandlers.getSkills,
  addTechnicalSkill: technicalHandlers.addSkill,
  updateTechnicalSkill: technicalHandlers.updateSkill,
  deleteTechnicalSkill: technicalHandlers.deleteSkill,
  getNonTechnicalSkills: nonTechnicalHandlers.getSkills,
  addNonTechnicalSkill: nonTechnicalHandlers.addSkill,
  updateNonTechnicalSkill: nonTechnicalHandlers.updateSkill,
  deleteNonTechnicalSkill: nonTechnicalHandlers.deleteSkill,
};
