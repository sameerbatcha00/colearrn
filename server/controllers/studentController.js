const fs = require('fs');
const path = require('path');
const Student = require('../models/Student');
const { sanitizeStudent, appendActivity, appendNotification } = require('../utils/profileMetrics');
const { cleanString, cleanStringArray } = require('../middleware/validateMiddleware');
const { YEAR_OF_STUDY_OPTIONS } = require('../utils/constants');
const { uploadDir } = require('../middleware/uploadMiddleware');

const removeLocalAvatarFile = (avatarPath) => {
  if (!avatarPath || !avatarPath.startsWith('/uploads/avatars/')) return;
  const filename = path.basename(avatarPath);
  const fullPath = path.join(uploadDir, filename);
  if (fs.existsSync(fullPath)) {
    try {
      fs.unlinkSync(fullPath);
    } catch (err) {
      // Non-fatal cleanup error
    }
  }
};

// @desc    Get authenticated student profile with stats & completion metrics
// @route   GET /api/students/profile
// @access  Private
const getProfile = async (req, res, next) => {
  try {
    const student = await Student.findById(req.student._id);
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student profile not found.' });
    }

    res.status(200).json({
      success: true,
      student: sanitizeStudent(student),
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update authenticated student profile
// @route   PUT /api/students/profile
// @access  Private
const updateProfile = async (req, res, next) => {
  try {
    const student = await Student.findById(req.student._id);
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student profile not found.' });
    }

    const updatedFields = [];

    if (req.body.name !== undefined) {
      const name = cleanString(req.body.name);
      if (name.length < 2 || name.length > 100) {
        return res.status(400).json({
          success: false,
          message: 'Full name must be between 2 and 100 characters.',
        });
      }
      if (student.name !== name) updatedFields.push('Name');
      student.name = name;
    }

    if (req.body.department !== undefined) {
      const department = cleanString(req.body.department);
      if (department.length < 2) {
        return res.status(400).json({ success: false, message: 'Department is required.' });
      }
      if (student.department !== department) updatedFields.push('Department');
      student.department = department;
    }

    if (req.body.yearOfStudy !== undefined) {
      const yearOfStudy = cleanString(req.body.yearOfStudy);
      if (!YEAR_OF_STUDY_OPTIONS.includes(yearOfStudy)) {
        return res.status(400).json({ success: false, message: 'Invalid year of study.' });
      }
      if (student.yearOfStudy !== yearOfStudy) updatedFields.push('Year of Study');
      student.yearOfStudy = yearOfStudy;
    }

    if (req.body.collegeName !== undefined) {
      const collegeName = cleanString(req.body.collegeName).slice(0, 140);
      if (student.collegeName !== collegeName) updatedFields.push('College Name');
      student.collegeName = collegeName;
    }

    if (req.body.phone !== undefined) {
      const phone = cleanString(req.body.phone);
      if (phone && !/^[0-9+\-\s()]{7,20}$/.test(phone)) {
        return res.status(400).json({
          success: false,
          message: 'Please enter a valid phone number (7-20 digits).',
        });
      }
      if (student.phone !== phone) updatedFields.push('Phone');
      student.phone = phone;
    }

    if (req.body.bio !== undefined) {
      const bio = cleanString(req.body.bio);
      if (bio.length > 500) {
        return res.status(400).json({
          success: false,
          message: 'Bio cannot exceed 500 characters.',
        });
      }
      if (student.bio !== bio) updatedFields.push('Bio');
      student.bio = bio;
    }

    if (req.body.careerInterests !== undefined) {
      const careerInterests = cleanStringArray(req.body.careerInterests, 15, 60);
      student.careerInterests = careerInterests;
      updatedFields.push('Career Interests');
    }

    if (req.body.learningInterests !== undefined) {
      const learningInterests = cleanStringArray(req.body.learningInterests, 25, 60);
      student.learningInterests = learningInterests;
      updatedFields.push('Learning Interests');
    }

    if (req.body.preferences && typeof req.body.preferences === 'object') {
      const { theme, emailNotifications, profileVisibility } = req.body.preferences;
      if (theme && ['light', 'dark'].includes(theme)) {
        student.preferences.theme = theme;
      }
      if (typeof emailNotifications === 'boolean') {
        student.preferences.emailNotifications = emailNotifications;
      }
      if (profileVisibility && ['college', 'private', 'public'].includes(profileVisibility)) {
        student.preferences.profileVisibility = profileVisibility;
      }
      updatedFields.push('Preferences');
    }

    if (updatedFields.length > 0) {
      appendActivity(student, {
        action: 'Profile Updated',
        category: 'Profile',
        detail: `Updated ${updatedFields.slice(0, 4).join(', ')}${updatedFields.length > 4 ? '...' : ''}`,
      });
    }

    await student.save();

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully.',
      student: sanitizeStudent(student),
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Upload profile avatar image
// @route   POST /api/students/profile/avatar
// @access  Private
const uploadProfileAvatar = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please select an image file to upload.',
      });
    }

    const student = await Student.findById(req.student._id);
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student not found.' });
    }

    // Delete old uploaded file if present
    if (student.profilePicture) {
      removeLocalAvatarFile(student.profilePicture);
    }

    student.profilePicture = `/uploads/avatars/${req.file.filename}`;
    appendActivity(student, {
      action: 'Profile Picture Updated',
      category: 'Profile',
      detail: 'Uploaded a new profile photograph.',
    });
    await student.save();

    res.status(200).json({
      success: true,
      message: 'Profile picture uploaded successfully.',
      profilePicture: student.profilePicture,
      student: sanitizeStudent(student),
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Remove profile avatar image
// @route   DELETE /api/students/profile/avatar
// @access  Private
const removeProfileAvatar = async (req, res, next) => {
  try {
    const student = await Student.findById(req.student._id);
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student not found.' });
    }

    if (student.profilePicture) {
      removeLocalAvatarFile(student.profilePicture);
    }

    student.profilePicture = '';
    appendActivity(student, {
      action: 'Profile Picture Removed',
      category: 'Profile',
      detail: 'Reverted to default initials avatar.',
    });
    await student.save();

    res.status(200).json({
      success: true,
      message: 'Profile picture removed.',
      student: sanitizeStudent(student),
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Mark all notifications as read
// @route   PUT /api/students/notifications/read
// @access  Private
const markNotificationsRead = async (req, res, next) => {
  try {
    const student = await Student.findById(req.student._id);
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student not found.' });
    }

    student.notifications.forEach((n) => {
      n.read = true;
    });
    await student.save();

    res.status(200).json({
      success: true,
      message: 'Notifications marked as read.',
      student: sanitizeStudent(student),
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete authenticated student profile & account
// @route   DELETE /api/students/profile
// @access  Private
const deleteProfile = async (req, res, next) => {
  try {
    const student = await Student.findById(req.student._id);
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student account not found.' });
    }

    if (student.profilePicture) {
      removeLocalAvatarFile(student.profilePicture);
    }

    await Student.findByIdAndDelete(req.student._id);

    res.status(200).json({
      success: true,
      message: 'Your student profile and account have been permanently deleted.',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProfile,
  updateProfile,
  uploadProfileAvatar,
  removeProfileAvatar,
  markNotificationsRead,
  deleteProfile,
};
