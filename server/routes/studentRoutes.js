const express = require('express');
const {
  getProfile,
  updateProfile,
  uploadProfileAvatar,
  removeProfileAvatar,
  markNotificationsRead,
  deleteProfile,
} = require('../controllers/studentController');
const {
  getTechnicalSkills,
  addTechnicalSkill,
  updateTechnicalSkill,
  deleteTechnicalSkill,
  getNonTechnicalSkills,
  addNonTechnicalSkill,
  updateNonTechnicalSkill,
  deleteNonTechnicalSkill,
} = require('../controllers/skillController');
const { getInterests, updateInterests } = require('../controllers/interestController');
const { protect } = require('../middleware/authMiddleware');
const { uploadAvatar } = require('../middleware/uploadMiddleware');
const { validateSkillPayload } = require('../middleware/validateMiddleware');

const router = express.Router();

// All student routes require valid JWT authentication
router.use(protect);

// Student Profile routes
router.route('/profile').get(getProfile).put(updateProfile).delete(deleteProfile);
router
  .route('/profile/avatar')
  .post(uploadAvatar.single('avatar'), uploadProfileAvatar)
  .delete(removeProfileAvatar);

router.put('/notifications/read', markNotificationsRead);

// Technical Skills routes
router
  .route('/technical-skills')
  .get(getTechnicalSkills)
  .post(validateSkillPayload, addTechnicalSkill);

router
  .route('/technical-skills/:skillId')
  .put(validateSkillPayload, updateTechnicalSkill)
  .delete(deleteTechnicalSkill);

// Non-Technical Skills routes
router
  .route('/non-technical-skills')
  .get(getNonTechnicalSkills)
  .post(validateSkillPayload, addNonTechnicalSkill);

router
  .route('/non-technical-skills/:skillId')
  .put(validateSkillPayload, updateNonTechnicalSkill)
  .delete(deleteNonTechnicalSkill);

// Learning Interests routes
router.route('/interests').get(getInterests).put(updateInterests);

module.exports = router;
