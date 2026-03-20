const express = require('express');
const router = express.Router();
const { getDashboardStats, getMonthlyStats } = require('../controllers/dashboardController');
const { protect, authorize } = require('../middleware/auth');

router.get('/stats', protect, authorize('admin', 'volunteer'), getDashboardStats);
router.get('/monthly', protect, authorize('admin'), getMonthlyStats);

module.exports = router;
