const express = require('express');
const router = express.Router();
const {
  createReport,
  getReports,
  getReport,
  updateReport,
  deleteReport,
  getReportByCaseId
} = require('../controllers/reportController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.route('/')
  .get(protect, getReports)
  .post(protect, upload.single('image'), createReport);

router.route('/:id')
  .get(protect, getReport)
  .put(protect, authorize('admin', 'volunteer'), updateReport)
  .delete(protect, authorize('admin'), deleteReport);

router.get('/case/:caseId', getReportByCaseId);

module.exports = router;
