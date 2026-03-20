const Volunteer = require('../models/Volunteer');

// @desc    Register as volunteer
// @route   POST /api/volunteers
// @access  Public
exports.registerVolunteer = async (req, res) => {
  try {
    const { name, email, phone, role, availability, experience } = req.body;

    // Check if already registered
    const existingVolunteer = await Volunteer.findOne({ email });
    if (existingVolunteer) {
      return res.status(400).json({
        success: false,
        message: 'You have already registered as a volunteer'
      });
    }

    // Add user if authenticated
    if (req.user) {
      req.body.user = req.user.id;
    }

    const volunteer = await Volunteer.create({
      user: req.user ? req.user.id : null,
      name,
      email,
      phone,
      role,
      availability,
      experience
    });

    res.status(201).json({
      success: true,
      message: 'Thank you for registering as a volunteer! We will contact you soon.',
      data: volunteer
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get all volunteers
// @route   GET /api/volunteers
// @access  Private (Admin)
exports.getVolunteers = async (req, res) => {
  try {
    const { status, role, page = 1, limit = 10 } = req.query;

    let query = {};
    if (status) query.status = status;
    if (role) query.role = role;

    const volunteers = await Volunteer.find(query)
      .populate('user', 'name email')
      .populate('approvedBy', 'name')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const count = await Volunteer.countDocuments(query);

    res.status(200).json({
      success: true,
      count: volunteers.length,
      total: count,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      data: volunteers
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get single volunteer
// @route   GET /api/volunteers/:id
// @access  Private (Admin)
exports.getVolunteer = async (req, res) => {
  try {
    const volunteer = await Volunteer.findById(req.params.id)
      .populate('user', 'name email phone')
      .populate('approvedBy', 'name');

    if (!volunteer) {
      return res.status(404).json({
        success: false,
        message: 'Volunteer not found'
      });
    }

    res.status(200).json({
      success: true,
      data: volunteer
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update volunteer status
// @route   PUT /api/volunteers/:id
// @access  Private (Admin)
exports.updateVolunteer = async (req, res) => {
  try {
    const { status } = req.body;

    let volunteer = await Volunteer.findById(req.params.id);

    if (!volunteer) {
      return res.status(404).json({
        success: false,
        message: 'Volunteer not found'
      });
    }

    volunteer.status = status;

    if (status === 'Approved' || status === 'Active') {
      volunteer.approvedBy = req.user.id;
      volunteer.approvedAt = Date.now();
    }

    await volunteer.save();

    res.status(200).json({
      success: true,
      message: `Volunteer status updated to ${status}`,
      data: volunteer
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Delete volunteer
// @route   DELETE /api/volunteers/:id
// @access  Private (Admin)
exports.deleteVolunteer = async (req, res) => {
  try {
    const volunteer = await Volunteer.findById(req.params.id);

    if (!volunteer) {
      return res.status(404).json({
        success: false,
        message: 'Volunteer not found'
      });
    }

    await volunteer.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Volunteer deleted successfully',
      data: {}
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get volunteer statistics
// @route   GET /api/volunteers/stats
// @access  Private (Admin)
exports.getVolunteerStats = async (req, res) => {
  try {
    const stats = await Volunteer.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    const byRole = await Volunteer.aggregate([
      { $match: { status: { $in: ['Approved', 'Active'] } } },
      {
        $group: {
          _id: '$role',
          count: { $sum: 1 }
        }
      }
    ]);

    const totalVolunteers = await Volunteer.countDocuments();
    const activeVolunteers = await Volunteer.countDocuments({ status: 'Active' });

    res.status(200).json({
      success: true,
      totalVolunteers,
      activeVolunteers,
      byStatus: stats,
      byRole
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
