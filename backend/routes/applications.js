const express = require('express');
const router = express.Router();
const { applyToOffer, getMyApplications, getCompanyApplications, updateStatus } = require('../controllers/applicationsController');
const { protect, authorize } = require('../middleware/auth');

router.post('/', protect, authorize('student'), applyToOffer);
router.get('/my', protect, authorize('student'), getMyApplications);
router.get('/company', protect, authorize('company'), getCompanyApplications);
router.put('/:id/status', protect, authorize('company'), updateStatus);

module.exports = router;
