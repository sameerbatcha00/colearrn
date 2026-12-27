const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { PROFICIENCY_LEVELS, YEAR_OF_STUDY_OPTIONS } = require('../utils/constants');

const skillSchema = new mongoose.Schema(
  {
    skillName: {
      type: String,
      required: [true, 'Skill name is required'],
      trim: true,
      minlength: [1, 'Skill name cannot be empty'],
      maxlength: [60, 'Skill name cannot exceed 60 characters'],
    },
    category: {
      type: String,
      required: [true, 'Skill category is required'],
      trim: true,
      maxlength: [40, 'Category cannot exceed 40 characters'],
      default: 'Other',
    },
    proficiencyLevel: {
      type: String,
      required: [true, 'Proficiency level is required'],
      enum: {
        values: PROFICIENCY_LEVELS,
        message: 'Proficiency level must be Beginner, Intermediate, or Advanced',
      },
      default: 'Beginner',
    },
  },
  {
    timestamps: true,
  }
);

const recentUpdateSchema = new mongoose.Schema(
  {
    action: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ['Account', 'Profile', 'Technical Skill', 'Non-Technical Skill', 'Interests', 'Security'],
      default: 'Profile',
    },
    detail: { type: String, trim: true, default: '' },
    timestamp: { type: Date, default: Date.now },
  },
  { _id: true }
);

const notificationSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
    type: {
      type: String,
      enum: ['info', 'success', 'warning'],
      default: 'info',
    },
    read: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: true }
);

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Student name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters long'],
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    registerNumber: {
      type: String,
      required: [true, 'Register number is required'],
      unique: true,
      uppercase: true,
      trim: true,
      minlength: [4, 'Register number must be at least 4 characters'],
      maxlength: [30, 'Register number cannot exceed 30 characters'],
      match: [
        /^[A-Z0-9\-/]+$/,
        'Register number may only contain letters, numbers, hyphens, or slashes',
      ],
    },
    department: {
      type: String,
      required: [true, 'Department is required'],
      trim: true,
      maxlength: [100, 'Department name cannot exceed 100 characters'],
    },
    yearOfStudy: {
      type: String,
      required: [true, 'Year of study is required'],
      enum: {
        values: YEAR_OF_STUDY_OPTIONS,
        message: 'Invalid year of study selected',
      },
    },
    collegeName: {
      type: String,
      trim: true,
      maxlength: [140, 'College name cannot exceed 140 characters'],
      default: 'CoLearn Partner Institute of Technology',
    },
    email: {
      type: String,
      required: [true, 'College email ID is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please provide a valid email address'],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters long'],
      select: false,
    },
    phone: {
      type: String,
      trim: true,
      default: '',
      maxlength: [20, 'Phone number cannot exceed 20 characters'],
    },
    profilePicture: {
      type: String,
      trim: true,
      default: '',
    },
    bio: {
      type: String,
      trim: true,
      default: '',
      maxlength: [500, 'Bio cannot exceed 500 characters'],
    },
    careerInterests: {
      type: [String],
      default: [],
    },
    technicalSkills: {
      type: [skillSchema],
      default: [],
    },
    nonTechnicalSkills: {
      type: [skillSchema],
      default: [],
    },
    learningInterests: {
      type: [String],
      default: [],
    },
    recentUpdates: {
      type: [recentUpdateSchema],
      default: [],
    },
    notifications: {
      type: [notificationSchema],
      default: [],
    },
    preferences: {
      theme: {
        type: String,
        enum: ['light', 'dark'],
        default: 'light',
      },
      emailNotifications: {
        type: Boolean,
        default: true,
      },
      profileVisibility: {
        type: String,
        enum: ['college', 'private', 'public'],
        default: 'college',
      },
    },
    resetPasswordToken: {
      type: String,
      select: false,
    },
    resetPasswordExpires: {
      type: Date,
      select: false,
    },
  },
  {
    timestamps: true,
  }
);

// Hash password before saving when modified
studentSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();

  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare candidate password with hashed password
studentSchema.methods.matchPassword = async function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

// Always strip sensitive fields if converted to JSON
studentSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.password;
  delete obj.resetPasswordToken;
  delete obj.resetPasswordExpires;
  delete obj.__v;
  return obj;
};

const Student = mongoose.model('Student', studentSchema);

module.exports = Student;
