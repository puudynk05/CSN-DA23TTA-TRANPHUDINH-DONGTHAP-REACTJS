const Comment = require('../models/Comment');
const asyncHandler = require('../utils/asyncHandler');

const getCommentsByBlog = asyncHandler(async (req, res) => {
  const { blogId } = req.params;
  const filter = { blog: blogId };

  if (!req.user || req.user.role !== 'admin') {
    filter.status = 'visible';
  }

  const comments = await Comment.find(filter)
    .populate('user', 'name avatar role')
    .sort({ createdAt: -1 });

  res.json(comments);
});

const createComment = asyncHandler(async (req, res) => {
  const { content } = req.body;

  if (!content) {
    res.status(400);
    throw new Error('Vui lòng nhập nội dung bình luận');
  }

  const comment = await Comment.create({
    blog: req.params.blogId,
    user: req.user._id,
    content,
  });

  const populated = await comment.populate('user', 'name avatar role');
  res.status(201).json(populated);
});

const deleteComment = asyncHandler(async (req, res) => {
  const comment = await Comment.findById(req.params.id);

  if (!comment) {
    res.status(404);
    throw new Error('Không tìm thấy bình luận');
  }

  if (
    comment.user.toString() !== req.user._id.toString() &&
    req.user.role !== 'admin'
  ) {
    res.status(403);
    throw new Error('Bạn không có quyền xoá bình luận này');
  }

  await comment.deleteOne();
  res.json({ message: 'Đã xoá bình luận' });
});

module.exports = {
  getCommentsByBlog,
  createComment,
  deleteComment,
};
