const express = require('express');
const {
  getUsers,
  getFavoriteBlogs,
  addFavoriteBlog,
  removeFavoriteBlog,
} = require('../controllers/userController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', protect, adminOnly, getUsers);
router.get('/favorites', protect, getFavoriteBlogs);
router.post('/favorites/:blogId', protect, addFavoriteBlog);
router.delete('/favorites/:blogId', protect, removeFavoriteBlog);

module.exports = router;
