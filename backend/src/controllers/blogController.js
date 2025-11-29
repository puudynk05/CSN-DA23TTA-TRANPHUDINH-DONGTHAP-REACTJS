const slugify = require('slugify');
const Blog = require('../models/Blog');
const asyncHandler = require('../utils/asyncHandler');

const buildSlug = (title) =>
  slugify(title, {
    lower: true,
    locale: 'vi',
    strict: true,
  });

const getBlogs = asyncHandler(async (req, res) => {
  const { tag, search, status } = req.query;
  const query = {};

  if (status) {
    query.status = status;
  } else {
    query.status = 'published';
  }

  if (tag) {
    query.tags = { $in: [tag] };
  }

  if (search) {
    query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { excerpt: { $regex: search, $options: 'i' } },
    ];
  }

  const blogs = await Blog.find(query)
    .populate('author', 'name avatar role')
    .sort({ publishedAt: -1, createdAt: -1 });

  res.json(blogs);
});

const getBlogBySlug = asyncHandler(async (req, res) => {
  const { slug } = req.params;
  const blog = await Blog.findOne({ slug })
    .populate('author', 'name avatar bio')
    .lean();

  if (!blog) {
    res.status(404);
    throw new Error('Không tìm thấy bài viết');
  }

  if (blog.status !== 'published' && req.user?.role !== 'admin') {
    res.status(403);
    throw new Error('Bài viết đang chờ duyệt');
  }

  res.json(blog);
});

const createBlog = asyncHandler(async (req, res) => {
  const { title, excerpt, content, tags, thumbnail, heroImage, status } = req.body;

  if (!title || !excerpt || !content) {
    res.status(400);
    throw new Error('Vui lòng nhập đầy đủ tiêu đề, mô tả ngắn và nội dung');
  }

  const slug = `${buildSlug(title)}-${Date.now()}`;

  const blog = await Blog.create({
    title,
    slug,
    excerpt,
    content,
    tags,
    thumbnail,
    heroImage,
    status: status || 'draft',
    author: req.user._id,
    publishedAt: status === 'published' ? new Date() : null,
    seo: req.body.seo,
  });

  const populatedBlog = await blog.populate('author', 'name avatar');
  res.status(201).json(populatedBlog);
});

const updateBlog = asyncHandler(async (req, res) => {
  const blog = await Blog.findById(req.params.id);

  if (!blog) {
    res.status(404);
    throw new Error('Không tìm thấy bài viết');
  }

  const updatableFields = [
    'title',
    'excerpt',
    'content',
    'tags',
    'thumbnail',
    'heroImage',
    'status',
    'seo',
    'featured',
  ];

  updatableFields.forEach((field) => {
    if (req.body[field] !== undefined) {
      blog[field] = req.body[field];
    }
  });

  if (req.body.title && req.body.title !== blog.title) {
    blog.slug = `${buildSlug(req.body.title)}-${Date.now()}`;
  }

  if (req.body.status === 'published' && !blog.publishedAt) {
    blog.publishedAt = new Date();
  }

  const updatedBlog = await blog.save();
  res.json(updatedBlog);
});

const deleteBlog = asyncHandler(async (req, res) => {
  const blog = await Blog.findById(req.params.id);

  if (!blog) {
    res.status(404);
    throw new Error('Không tìm thấy bài viết');
  }

  await blog.deleteOne();
  res.json({ message: 'Đã xoá bài viết' });
});

module.exports = {
  getBlogs,
  getBlogBySlug,
  createBlog,
  updateBlog,
  deleteBlog,
};
