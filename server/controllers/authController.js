const crypto = require('crypto');
const Student = require('../models/Student');
const generateToken = require('../utils/generateToken');
const { sanitizeStudent, appendActivity, appendNotification } = require('../utils/profileMetrics');
const { cleanString, isValidEmail } = require('../middleware/validateMiddleware');

// @desc    Register a new student account
// @route   POST /api/auth/register
// @access  Public
const registerStudent = async (req, res, next) => {
  try {
    const { name, registerNumber, department, yearOfStudy, email, password, collegeName } =
      req.sanitized;

    const existingEmail = await Student.findOne({ email });
    if (existingEmail) {
      return res.status(409).json({
        success: false,
        message: 'This college email address is already registered.',
      });
    }

    const existingRegNo = await Student.findOne({ registerNumber });
    if (existingRegNo) {
      return res.status(409).json({
        success: false,
        message: 'This register number is already registered.',
      });
    }

    const student = new Student({
      name,
      registerNumber,
      department,
      yearOfStudy,
      collegeName,
      email,
      password,
    });

    appendActivity(student, {
      action: 'Account Created',
      category: 'Account',
      detail: `Registered as ${department} (${yearOfStudy})`,
    });

    appendNotification(student, {
      title: 'Welcome to CoLearn!',
      message: 'Start by completing your profile, adding your skills, and selecting learning interests.',
      type: 'success',
    });

    await student.save();

    const token = generateToken(student._id, false);

    res.status(201).json({
      success: true,
      message: 'Account created successfully! Welcome to CoLearn.',
      token,
      student: sanitizeStudent(student),
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Login student
// @route   POST /api/auth/login
// @access  Public
const loginStudent = async (req, res, next) => {
  try {
    const { email, password, rememberMe } = req.sanitized;

    const student = await Student.findOne({ email }).select('+password');
    if (!student) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email address or password.',
      });
    }

    const isMatch = await student.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email address or password.',
      });
    }

    const token = generateToken(student._id, rememberMe);

    res.status(200).json({
      success: true,
      message: `Welcome back, ${student.name}!`,
      token,
      student: sanitizeStudent(student),
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get currently logged-in student profile
// @route   GET /api/auth/me
// @access  Private
const getMe = async (req, res, next) => {
  try {
    const student = await Student.findById(req.student._id);
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student account not found.',
      });
    }

    res.status(200).json({
      success: true,
      student: sanitizeStudent(student),
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Change password for authenticated student
// @route   PUT /api/auth/change-password
// @access  Private
const changePassword = async (req, res, next) => {
  try {
    const currentPassword =
      typeof req.body.currentPassword === 'string' ? req.body.currentPassword : '';
    const newPassword = typeof req.body.newPassword === 'string' ? req.body.newPassword : '';
    const confirmPassword =
      typeof req.body.confirmPassword === 'string' ? req.body.confirmPassword : undefined;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: 'Current password and new password are required.',
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'New password must be at least 6 characters long.',
      });
    }

    if (confirmPassword !== undefined && newPassword !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: 'New password and confirm password do not match.',
      });
    }

    const student = await Student.findById(req.student._id).select('+password');
    const isMatch = await student.matchPassword(currentPassword);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Current password is incorrect.',
      });
    }

    student.password = newPassword;
    appendActivity(student, {
      action: 'Password Updated',
      category: 'Security',
      detail: 'Your account password was changed successfully.',
    });
    appendNotification(student, {
      title: 'Password Changed',
      message: 'Your account password was updated. If this was not you, contact support immediately.',
      type: 'info',
    });

    await student.save();

    res.status(200).json({
      success: true,
      message: 'Password updated successfully.',
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Initiate password reset request
// @route   POST /api/auth/forgot-password
// @access  Public
const forgotPassword = async (req, res, next) => {
  try {
    const email = cleanString(req.body.email).toLowerCase();
    if (!isValidEmail(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.',
      });
    }

    const student = await Student.findOne({ email });
    // Always return a generic success message to prevent email enumeration
    if (!student) {
      return res.status(200).json({
        success: true,
        message:
          'If an account exists for that email, password reset instructions have been prepared.',
      });
    }

    const resetToken = crypto.randomBytes(24).toString('hex');
    student.resetPasswordToken = crypto.createHash('sha256').update(resetToken).digest('hex');
    student.resetPasswordExpires = new Date(Date.now() + 30 * 60 * 1000); // 30 minutes
    await student.save({ validateBeforeSave: false });

    res.status(200).json({
      success: true,
      message:
        'Password reset instructions have been generated. Use the reset code below within 30 minutes (SMTP delivery disabled in local dev).',
      // Expose token only in non-production environments for demo/testing
      ...(process.env.NODE_ENV !== 'production' ? { demoResetToken: resetToken } : {}),
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Complete password reset using reset token
// @route   POST /api/auth/reset-password
// @access  Public
const resetPassword = async (req, res, next) => {
  try {
    const token = cleanString(req.body.token);
    const newPassword = typeof req.body.newPassword === 'string' ? req.body.newPassword : '';

    if (!token) {
      return res.status(400).json({ success: false, message: 'Reset token is required.' });
    }
    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'New password must be at least 6 characters long.',
      });
    }

    const hashedToken = crypto.createHash('sha256').update(token).digest('hex');
    const student = await Student.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpires: { $gt: new Date() },
    }).select('+resetPasswordToken +resetPasswordExpires +password');

    if (!student) {
      return res.status(400).json({
        success: false,
        message: 'Invalid or expired reset token.',
      });
    }

    student.password = newPassword;
    student.resetPasswordToken = undefined;
    student.resetPasswordExpires = undefined;
    appendActivity(student, {
      action: 'Password Reset',
      category: 'Security',
      detail: 'Password reset completed via recovery token.',
    });
    await student.save();

    res.status(200).json({
      success: true,
      message: 'Password has been reset successfully. You can now log in.',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  registerStudent,
  loginStudent,
  getMe,
  changePassword,
  forgotPassword,
  resetPassword,
};
