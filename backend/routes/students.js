const express = require('express');
const router = express.Router();
const { getProfile, updateProfile, uploadCV, saveOffer, getSavedOffers, searchStudents } = require('../controllers/studentsController');
const { protect, authorize } = require('../middleware/auth');

router.get('/profile', protect, authorize('student'), getProfile);
router.put('/profile', protect, authorize('student'), updateProfile);
router.post('/upload-cv', protect, authorize('student'), uploadCV);
router.post('/save-offer/:offerId', protect, authorize('student'), saveOffer);
router.get('/saved-offers', protect, authorize('student'), getSavedOffers);
router.get('/search', protect, authorize('company', 'admin'), searchStudents);

module.exports = router;
