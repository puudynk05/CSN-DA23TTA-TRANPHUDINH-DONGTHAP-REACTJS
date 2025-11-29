const express = require('express');
const {
  getPlaces,
  getPlaceBySlug,
  createPlace,
  updatePlace,
  deletePlace,
} = require('../controllers/placeController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/').get(getPlaces).post(protect, adminOnly, createPlace);
router.get('/slug/:slug', getPlaceBySlug);
router
  .route('/:id')
  .put(protect, adminOnly, updatePlace)
  .delete(protect, adminOnly, deletePlace);

module.exports = router;
