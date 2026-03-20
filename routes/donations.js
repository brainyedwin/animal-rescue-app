const express = require('express');
const router = express.Router();
const {
  createDonation,
  getDonations,
  getDonation,
  getMyDonations,
  getDonationStats
} = require('../controllers/donationController');
const { protect, authorize } = require('../middleware/auth');

router.route('/')
  .get(protect, authorize('admin'), getDonations)
  .post(createDonation);

router.get('/stats', protect, authorize('admin'), getDonationStats);
router.get('/my/history', protect, getMyDonations);
router.get('/:id', protect, getDonation);

module.exports = router;
