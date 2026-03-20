const express = require('express');
const router = express.Router();
const {
  createAdoption,
  getAdoptions,
  getAdoption,
  updateAdoption,
  getMyAdoptions
} = require('../controllers/adoptionController');
const { protect, authorize } = require('../middleware/auth');

router.route('/')
  .get(protect, authorize('admin', 'volunteer'), getAdoptions)
  .post(protect, createAdoption);

router.get('/my/requests', protect, getMyAdoptions);

router.route('/:id')
  .get(protect, getAdoption)
  .put(protect, authorize('admin'), updateAdoption);

module.exports = router;
