const User = require('../models/User');
const Blog = require('../models/Blog');
const asyncHandler = require('../utils/asyncHandler');

const getUsers = asyncHandler(async (req, res) => {
  const users = await User.find().select('-password');
  res.json(users);
});

const getFavoriteBlogs = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).populate('favoriteBlogs');
  res.json(user.favoriteBlogs || []);
});

const addFavoriteBlog = asyncHandler(async (req, res) => {
  const { blogId } = req.params;
  const blog = await Blog.findById(blogId);

  if (!blog) {
    res.status(404);
    throw new Error('Không tìm thấy bài viết');
  }

  const user = await User.findById(req.user._id);
  if (!user.favoriteBlogs.includes(blogId)) {
    user.favoriteBlogs.push(blogId);
    await user.save();
  }

  res.json({ message: 'Đã lưu bài viết yêu thích', favorites: user.favoriteBlogs });
});

const removeFavoriteBlog = asyncHandler(async (req, res) => {
  const { blogId } = req.params;
  const user = await User.findById(req.user._id);
  user.favoriteBlogs = user.favoriteBlogs.filter(
    (fav) => fav.toString() !== blogId
  );
  await user.save();

  res.json({ message: 'Đã bỏ lưu bài viết', favorites: user.favoriteBlogs });
});

module.exports = {
  getUsers,
  getFavoriteBlogs,
  addFavoriteBlog,
  removeFavoriteBlog,
};
