const express = require('express');
const router = express.Router();
const { getSystemAnalytics, createNewTask, approveSystemWithdrawal, generateCoupons, updateSystemSettings } = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');

router.get('/analytics', protect, admin, getSystemAnalytics);
router.post('/tasks/create', protect, admin, createNewTask);
router.post('/withdraw/approve', protect, admin, approveSystemWithdrawal);

// New Coupon & Configurations endpoints
router.post('/coupons/generate', protect, admin, generateCoupons);
router.put('/settings/update', protect, admin, updateSystemSettings);

module.exports = router;

