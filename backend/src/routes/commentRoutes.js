const express = require('express');
const {
  getCommentsByBlog,
  createComment,
  deleteComment,
} = require('../controllers/commentController');
const { protect, optionalAuth } = require('../middleware/authMiddleware');

const router = express.Router({ mergeParams: true });

router.get('/:blogId', optionalAuth, getCommentsByBlog);
router.post('/:blogId', protect, createComment);
router.delete('/:id', protect, deleteComment);

module.exports = router;
