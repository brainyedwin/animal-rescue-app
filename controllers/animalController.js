const Animal = require('../models/Animal');

// @desc    Get all animals
// @route   GET /api/animals
// @access  Public
exports.getAnimals = async (req, res) => {
  try {
    const { type, gender, adoptionStatus, page = 1, limit = 10 } = req.query;

    // Build query
    let query = {};
    if (type) query.type = type;
    if (gender) query.gender = gender;
    if (adoptionStatus) query.adoptionStatus = adoptionStatus;

    const animals = await Animal.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const count = await Animal.countDocuments(query);

    res.status(200).json({
      success: true,
      count: animals.length,
      total: count,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      data: animals
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get single animal
// @route   GET /api/animals/:id
// @access  Public
exports.getAnimal = async (req, res) => {
  try {
    const animal = await Animal.findById(req.params.id);

    if (!animal) {
      return res.status(404).json({
        success: false,
        message: 'Animal not found'
      });
    }

    res.status(200).json({
      success: true,
      data: animal
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Create new animal
// @route   POST /api/animals
// @access  Private (Admin/Volunteer)
exports.createAnimal = async (req, res) => {
  try {
    // Handle image upload
    if (req.file) {
      req.body.image = req.file.filename;
    }

    const animal = await Animal.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Animal added successfully',
      data: animal
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update animal
// @route   PUT /api/animals/:id
// @access  Private (Admin/Volunteer)
exports.updateAnimal = async (req, res) => {
  try {
    let animal = await Animal.findById(req.params.id);

    if (!animal) {
      return res.status(404).json({
        success: false,
        message: 'Animal not found'
      });
    }

    // Handle image upload
    if (req.file) {
      req.body.image = req.file.filename;
    }

    animal = await Animal.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      success: true,
      message: 'Animal updated successfully',
      data: animal
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Delete animal
// @route   DELETE /api/animals/:id
// @access  Private (Admin only)
exports.deleteAnimal = async (req, res) => {
  try {
    const animal = await Animal.findById(req.params.id);

    if (!animal) {
      return res.status(404).json({
        success: false,
        message: 'Animal not found'
      });
    }

    await animal.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Animal deleted successfully',
      data: {}
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
