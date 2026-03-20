const AnimalReport = require('../models/AnimalReport');
const path = require('path');

// @desc    Create new animal report
// @route   POST /api/reports
// @access  Private
exports.createReport = async (req, res) => {
  try {
    const { location, description, emergencyLevel, animalType } = req.body;

    // Add user to req.body
    req.body.reportedBy = req.user.id;

    // Handle image upload
    let imagePath = 'no-image.jpg';
    if (req.file) {
      imagePath = req.file.filename;
    }

    // Parse location if it's a string
    let locationData = location;
    if (typeof location === 'string') {
      try {
        locationData = JSON.parse(location);
      } catch (e) {
        locationData = { address: location };
      }
    }

    const report = await AnimalReport.create({
      reportedBy: req.user.id,
      location: locationData,
      description,
      emergencyLevel,
      animalType,
      image: imagePath
    });

    res.status(201).json({
      success: true,
      message: 'Animal report created successfully',
      data: report
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get all reports
// @route   GET /api/reports
// @access  Private
exports.getReports = async (req, res) => {
  try {
    const { status, emergencyLevel, page = 1, limit = 10 } = req.query;

    // Build query
    let query = {};
    if (status) query.status = status;
    if (emergencyLevel) query.emergencyLevel = emergencyLevel;

    const reports = await AnimalReport.find(query)
      .populate('reportedBy', 'name email phone')
      .populate('assignedTo', 'name email')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const count = await AnimalReport.countDocuments(query);

    res.status(200).json({
      success: true,
      count: reports.length,
      total: count,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      data: reports
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get single report
// @route   GET /api/reports/:id
// @access  Private
exports.getReport = async (req, res) => {
  try {
    const report = await AnimalReport.findById(req.params.id)
      .populate('reportedBy', 'name email phone')
      .populate('assignedTo', 'name email')
      .populate('notes.addedBy', 'name');

    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Report not found'
      });
    }

    res.status(200).json({
      success: true,
      data: report
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update report status
// @route   PUT /api/reports/:id
// @access  Private (Admin/Volunteer)
exports.updateReport = async (req, res) => {
  try {
    const { status, assignedTo, note } = req.body;

    let report = await AnimalReport.findById(req.params.id);

    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Report not found'
      });
    }

    // Update fields
    if (status) report.status = status;
    if (assignedTo) report.assignedTo = assignedTo;
    
    // Add note if provided
    if (note) {
      report.notes.push({
        note,
        addedBy: req.user.id
      });
    }

    report.updatedAt = Date.now();
    await report.save();

    res.status(200).json({
      success: true,
      message: 'Report updated successfully',
      data: report
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Delete report
// @route   DELETE /api/reports/:id
// @access  Private (Admin only)
exports.deleteReport = async (req, res) => {
  try {
    const report = await AnimalReport.findById(req.params.id);

    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Report not found'
      });
    }

    await report.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Report deleted successfully',
      data: {}
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get reports by case ID
// @route   GET /api/reports/case/:caseId
// @access  Public
exports.getReportByCaseId = async (req, res) => {
  try {
    const report = await AnimalReport.findOne({ caseId: req.params.caseId })
      .populate('reportedBy', 'name email phone')
      .populate('assignedTo', 'name email');

    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Report not found'
      });
    }

    res.status(200).json({
      success: true,
      data: report
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
