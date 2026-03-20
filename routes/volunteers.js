const express = require('express');
const router = express.Router();
const {
  registerVolunteer,
  getVolunteers,
  getVolunteer,
  updateVolunteer,
  deleteVolunteer,
  getVolunteerStats
} = require('../controllers/volunteerController');
const { protect, authorize } = require('../middleware/auth');

router.route('/')
  .get(protect, authorize('admin'), getVolunteers)
  .post(registerVolunteer);

router.get('/stats', protect, authorize('admin'), getVolunteerStats);

router.route('/:id')
  .get(protect, authorize('admin'), getVolunteer)
  .put(protect, authorize('admin'), updateVolunteer)
  .delete(protect, authorize('admin'), deleteVolunteer);

module.exports = router;
