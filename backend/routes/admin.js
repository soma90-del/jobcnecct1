const express = require('express');
const router = express.Router();
const { getStats, getUsers, updateUser, getCompanies, verifyCompany, getPendingOffers, moderateOffer } = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect, authorize('admin'));

router.get('/stats', getStats);
router.get('/users', getUsers);
router.put('/users/:id', updateUser);
router.get('/companies', getCompanies);
router.put('/companies/:id/verify', verifyCompany);
router.get('/offers/pending', getPendingOffers);
router.put('/offers/:id/moderate', moderateOffer);

module.exports = router;
