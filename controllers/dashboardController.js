const AnimalReport = require('../models/AnimalReport');
const Animal = require('../models/Animal');
const Donation = require('../models/Donation');
const Volunteer = require('../models/Volunteer');
const Adoption = require('../models/Adoption');

// @desc    Get dashboard statistics
// @route   GET /api/dashboard/stats
// @access  Private (Admin)
exports.getDashboardStats = async (req, res) => {
  try {
    // Rescue Cases Stats
    const totalCases = await AnimalReport.countDocuments();
    const activeCases = await AnimalReport.countDocuments({ 
      status: { $in: ['Pending', 'Rescued', 'Under Treatment'] } 
    });
    const completedRescues = await AnimalReport.countDocuments({ status: 'Closed' });
    const pendingCases = await AnimalReport.countDocuments({ status: 'Pending' });

    // Cases by Emergency Level
    const casesByEmergency = await AnimalReport.aggregate([
      {
        $group: {
          _id: '$emergencyLevel',
          count: { $sum: 1 }
        }
      }
    ]);

    // Cases by Status
    const casesByStatus = await AnimalReport.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    // Animal Stats
    const totalAnimals = await Animal.countDocuments();
    const availableForAdoption = await Animal.countDocuments({ adoptionStatus: 'Available' });
    const adoptedAnimals = await Animal.countDocuments({ adoptionStatus: 'Adopted' });

    // Donation Stats
    const totalDonations = await Donation.countDocuments({ status: 'Completed' });
    const donationAmount = await Donation.aggregate([
      { $match: { status: 'Completed' } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);

    // Volunteer Stats
    const totalVolunteers = await Volunteer.countDocuments();
    const activeVolunteers = await Volunteer.countDocuments({ status: 'Active' });
    const pendingVolunteers = await Volunteer.countDocuments({ status: 'Pending' });

    // Adoption Stats
    const totalAdoptions = await Adoption.countDocuments();
    const pendingAdoptions = await Adoption.countDocuments({ status: 'Pending' });
    const approvedAdoptions = await Adoption.countDocuments({ status: 'Approved' });

    // Recent Activities
    const recentReports = await AnimalReport.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('reportedBy', 'name');

    const recentDonations = await Donation.find({ status: 'Completed' })
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      success: true,
      data: {
        rescueCases: {
          total: totalCases,
          active: activeCases,
          completed: completedRescues,
          pending: pendingCases,
          byEmergency: casesByEmergency,
          byStatus: casesByStatus
        },
        animals: {
          total: totalAnimals,
          available: availableForAdoption,
          adopted: adoptedAnimals
        },
        donations: {
          total: totalDonations,
          amount: donationAmount.length > 0 ? donationAmount[0].total : 0
        },
        volunteers: {
          total: totalVolunteers,
          active: activeVolunteers,
          pending: pendingVolunteers
        },
        adoptions: {
          total: totalAdoptions,
          pending: pendingAdoptions,
          approved: approvedAdoptions
        },
        recentActivities: {
          reports: recentReports,
          donations: recentDonations
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get monthly statistics
// @route   GET /api/dashboard/monthly
// @access  Private (Admin)
exports.getMonthlyStats = async (req, res) => {
  try {
    const currentYear = new Date().getFullYear();

    // Monthly rescue cases
    const monthlyCases = await AnimalReport.aggregate([
      {
        $match: {
          createdAt: {
            $gte: new Date(`${currentYear}-01-01`),
            $lte: new Date(`${currentYear}-12-31`)
          }
        }
      },
      {
        $group: {
          _id: { $month: '$createdAt' },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    // Monthly donations
    const monthlyDonations = await Donation.aggregate([
      {
        $match: {
          status: 'Completed',
          createdAt: {
            $gte: new Date(`${currentYear}-01-01`),
            $lte: new Date(`${currentYear}-12-31`)
          }
        }
      },
      {
        $group: {
          _id: { $month: '$createdAt' },
          total: { $sum: '$amount' },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    res.status(200).json({
      success: true,
      data: {
        year: currentYear,
        cases: monthlyCases,
        donations: monthlyDonations
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
