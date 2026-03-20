const Donation = require('../models/Donation');

// @desc    Create donation
// @route   POST /api/donations
// @access  Public
exports.createDonation = async (req, res) => {
  try {
    const { donorName, donorEmail, amount, purpose, paymentMethod, message } = req.body;

    // Add user if authenticated
    if (req.user) {
      req.body.donor = req.user.id;
    }

    const donation = await Donation.create({
      donor: req.user ? req.user.id : null,
      donorName,
      donorEmail,
      amount,
      purpose,
      paymentMethod,
      message
    });

    res.status(201).json({
      success: true,
      message: 'Thank you for your donation!',
      data: donation
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get all donations
// @route   GET /api/donations
// @access  Private (Admin)
exports.getDonations = async (req, res) => {
  try {
    const { purpose, status, page = 1, limit = 10 } = req.query;

    let query = {};
    if (purpose) query.purpose = purpose;
    if (status) query.status = status;

    const donations = await Donation.find(query)
      .populate('donor', 'name email')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const count = await Donation.countDocuments(query);

    // Calculate total amount
    const totalAmount = await Donation.aggregate([
      { $match: { status: 'Completed' } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);

    res.status(200).json({
      success: true,
      count: donations.length,
      total: count,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      totalAmount: totalAmount.length > 0 ? totalAmount[0].total : 0,
      data: donations
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get single donation
// @route   GET /api/donations/:id
// @access  Private
exports.getDonation = async (req, res) => {
  try {
    const donation = await Donation.findById(req.params.id)
      .populate('donor', 'name email');

    if (!donation) {
      return res.status(404).json({
        success: false,
        message: 'Donation not found'
      });
    }

    res.status(200).json({
      success: true,
      data: donation
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get my donations
// @route   GET /api/donations/my/history
// @access  Private
exports.getMyDonations = async (req, res) => {
  try {
    const donations = await Donation.find({ donor: req.user.id })
      .sort({ createdAt: -1 });

    const totalDonated = await Donation.aggregate([
      { $match: { donor: req.user._id, status: 'Completed' } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);

    res.status(200).json({
      success: true,
      count: donations.length,
      totalDonated: totalDonated.length > 0 ? totalDonated[0].total : 0,
      data: donations
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get donation statistics
// @route   GET /api/donations/stats
// @access  Private (Admin)
exports.getDonationStats = async (req, res) => {
  try {
    const stats = await Donation.aggregate([
      { $match: { status: 'Completed' } },
      {
        $group: {
          _id: '$purpose',
          total: { $sum: '$amount' },
          count: { $sum: 1 }
        }
      }
    ]);

    const totalDonations = await Donation.countDocuments({ status: 'Completed' });
    const totalAmount = await Donation.aggregate([
      { $match: { status: 'Completed' } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);

    res.status(200).json({
      success: true,
      totalDonations,
      totalAmount: totalAmount.length > 0 ? totalAmount[0].total : 0,
      byPurpose: stats
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
