const express = require('express');
const router = express.Router();
const { getMyProfile, getCompany, updateProfile, uploadLogo } = require('../controllers/companiesController');
const { protect, authorize } = require('../middleware/auth');

router.get('/profile', protect, authorize('company'), getMyProfile);
router.put('/profile', protect, authorize('company'), updateProfile);
router.post('/upload-logo', protect, authorize('company'), uploadLogo);
router.get('/:id', getCompany);

module.exports = router;
