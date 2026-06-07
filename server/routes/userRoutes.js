const express = require('express');
const router = express.Router();
const { getUserProfile, getAvailableTasks, completeTask, requestWithdrawal } = require('../controllers/userController');

// Import our security guard middleware
const { protect } = require('../middleware/authMiddleware');

// Notice how we put 'protect' first! The request hits the guard before reaching the controller.
router.get('/profile', protect, getUserProfile);
router.get('/tasks', protect, getAvailableTasks);
router.post('/tasks/complete', protect, completeTask);
router.post('/withdraw', protect, requestWithdrawal);

module.exports = router;

