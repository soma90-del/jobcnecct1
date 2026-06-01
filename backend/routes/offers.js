const express = require('express');
const router = express.Router();
const { getOffers, getOffer, createOffer, updateOffer, deleteOffer, getMyOffers } = require('../controllers/offersController');
const { protect, authorize } = require('../middleware/auth');

router.get('/', getOffers);
router.get('/company/my', protect, authorize('company'), getMyOffers);
router.get('/:id', getOffer);
router.post('/', protect, authorize('company'), createOffer);
router.put('/:id', protect, authorize('company'), updateOffer);
router.delete('/:id', protect, authorize('company'), deleteOffer);

module.exports = router;
