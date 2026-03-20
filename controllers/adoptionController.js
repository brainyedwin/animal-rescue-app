const Adoption = require('../models/Adoption');
const Animal = require('../models/Animal');

// @desc    Submit adoption request
// @route   POST /api/adoptions
// @access  Private
exports.createAdoption = async (req, res) => {
  try {
    const { animalId, adopterDetails } = req.body;

    // Check if animal exists
    const animal = await Animal.findById(animalId);
    if (!animal) {
      return res.status(404).json({
        success: false,
        message: 'Animal not found'
      });
    }

    // Check if animal is available
    if (animal.adoptionStatus !== 'Available') {
      return res.status(400).json({
        success: false,
        message: 'Animal is not available for adoption'
      });
    }

    // Create adoption request
    const adoption = await Adoption.create({
      animal: animalId,
      adopter: req.user.id,
      adopterDetails
    });

    // Update animal status to Pending
    animal.adoptionStatus = 'Pending';
    await animal.save();

    res.status(201).json({
      success: true,
      message: 'Adoption request submitted successfully',
      data: adoption
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get all adoption requests
// @route   GET /api/adoptions
// @access  Private (Admin/Volunteer)
exports.getAdoptions = async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;

    let query = {};
    if (status) query.status = status;

    const adoptions = await Adoption.find(query)
      .populate('animal', 'name type breed age image')
      .populate('adopter', 'name email phone')
      .populate('approvedBy', 'name')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const count = await Adoption.countDocuments(query);

    res.status(200).json({
      success: true,
      count: adoptions.length,
      total: count,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      data: adoptions
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get single adoption request
// @route   GET /api/adoptions/:id
// @access  Private
exports.getAdoption = async (req, res) => {
  try {
    const adoption = await Adoption.findById(req.params.id)
      .populate('animal')
      .populate('adopter', 'name email phone')
      .populate('approvedBy', 'name');

    if (!adoption) {
      return res.status(404).json({
        success: false,
        message: 'Adoption request not found'
      });
    }

    res.status(200).json({
      success: true,
      data: adoption
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update adoption status (Approve/Reject)
// @route   PUT /api/adoptions/:id
// @access  Private (Admin only)
exports.updateAdoption = async (req, res) => {
  try {
    const { status, reason } = req.body;

    let adoption = await Adoption.findById(req.params.id);

    if (!adoption) {
      return res.status(404).json({
        success: false,
        message: 'Adoption request not found'
      });
    }

    adoption.status = status;
    if (reason) adoption.reason = reason;

    if (status === 'Approved') {
      adoption.approvedBy = req.user.id;
      adoption.approvedAt = Date.now();

      // Update animal status
      const animal = await Animal.findById(adoption.animal);
      if (animal) {
        animal.adoptionStatus = 'Adopted';
        await animal.save();
      }
    } else if (status === 'Rejected') {
      // Make animal available again
      const animal = await Animal.findById(adoption.animal);
      if (animal) {
        animal.adoptionStatus = 'Available';
        await animal.save();
      }
    }

    await adoption.save();

    res.status(200).json({
      success: true,
      message: `Adoption request ${status.toLowerCase()} successfully`,
      data: adoption
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get my adoption requests
// @route   GET /api/adoptions/my/requests
// @access  Private
exports.getMyAdoptions = async (req, res) => {
  try {
    const adoptions = await Adoption.find({ adopter: req.user.id })
      .populate('animal', 'name type breed age image')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: adoptions.length,
      data: adoptions
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
