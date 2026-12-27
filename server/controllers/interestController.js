const Student = require('../models/Student');
const { sanitizeStudent, appendActivity } = require('../utils/profileMetrics');
const { cleanStringArray } = require('../middleware/validateMiddleware');

// @desc    Get learning interests for authenticated student
// @route   GET /api/students/interests
// @access  Private
const getInterests = async (req, res, next) => {
  try {
    const student = await Student.findById(req.student._id);
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student not found.' });
    }

    res.status(200).json({
      success: true,
      count: student.learningInterests.length,
      learningInterests: student.learningInterests,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update learning interests for authenticated student
// @route   PUT /api/students/interests
// @access  Private
const updateInterests = async (req, res, next) => {
  try {
    const incoming = req.body.learningInterests ?? req.body.interests;
    if (!Array.isArray(incoming)) {
      return res.status(400).json({
        success: false,
        message: 'Learning interests must be provided as an array.',
      });
    }

    const cleanedInterests = cleanStringArray(incoming, 30, 60);
    const student = await Student.findById(req.student._id);
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student not found.' });
    }

    student.learningInterests = cleanedInterests;

    appendActivity(student, {
      action: 'Updated Learning Interests',
      category: 'Interests',
      detail:
        cleanedInterests.length > 0
          ? `${cleanedInterests.length} interest${cleanedInterests.length === 1 ? '' : 's'} saved`
          : 'Cleared learning interests',
    });

    await student.save();

    res.status(200).json({
      success: true,
      message: 'Learning interests saved successfully.',
      learningInterests: student.learningInterests,
      student: sanitizeStudent(student),
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getInterests,
  updateInterests,
};
