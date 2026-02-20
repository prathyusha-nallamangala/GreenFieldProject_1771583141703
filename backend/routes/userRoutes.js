const express = require('express');
const router = express.Router();
const { createUser, getUsers } = require('../controllers/userController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Public routes (for testing, will be protected later)
router.route('/').post(createUser).get(getUsers);

// Example of protected routes (will enable after auth setup is complete)
// router.route('/').post(protect, authorize('admin'), createUser);
// router.route('/').get(protect, authorize('admin', 'user_manager'), getUsers);

module.exports = router;