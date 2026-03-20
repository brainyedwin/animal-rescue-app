const express = require('express');
const router = express.Router();
const {
  getAnimals,
  getAnimal,
  createAnimal,
  updateAnimal,
  deleteAnimal
} = require('../controllers/animalController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.route('/')
  .get(getAnimals)
  .post(protect, authorize('admin', 'volunteer'), upload.single('image'), createAnimal);

router.route('/:id')
  .get(getAnimal)
  .put(protect, authorize('admin', 'volunteer'), upload.single('image'), updateAnimal)
  .delete(protect, authorize('admin'), deleteAnimal);

module.exports = router;
