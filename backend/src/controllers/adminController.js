const User = require('../models/User');
const Blog = require('../models/Blog');
const Place = require('../models/Place');
const Food = require('../models/Food');
const asyncHandler = require('../utils/asyncHandler');
const slugify = require('slugify');

const buildSlug = (text) =>
  slugify(text, {
    lower: true,
    locale: 'vi',
    strict: true,
  });

// ========== USER MANAGEMENT ==========
const getAllUsers = asyncHandler(async (req, res) => {
  const { search, role } = req.query;
  const query = {};

  if (search) {
    query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
    ];
  }

  if (role) {
    query.role = role;
  }

  const users = await User.find(query).select('-password').sort({ createdAt: -1 });
  res.json(users);
});

const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select('-password');

  if (!user) {
    res.status(404);
    throw new Error('Không tìm thấy người dùng');
  }

  res.json(user);
});

const createUser = asyncHandler(async (req, res) => {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password) {
    res.status(400);
    throw new Error('Vui lòng nhập đầy đủ tên, email và mật khẩu');
  }

  const userExists = await User.findOne({ email });

  if (userExists) {
    res.status(400);
    throw new Error('Email đã tồn tại trong hệ thống');
  }

  const user = await User.create({
    name,
    email,
    password,
    role: role || 'user',
  });

  const createdUser = await User.findById(user._id).select('-password');
  res.status(201).json(createdUser);
});

const updateUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    res.status(404);
    throw new Error('Không tìm thấy người dùng');
  }

  const updatableFields = ['name', 'email', 'role', 'avatar', 'bio', 'location', 'socials'];
  updatableFields.forEach((field) => {
    if (req.body[field] !== undefined) {
      user[field] = req.body[field];
    }
  });

  if (req.body.password) {
    user.password = req.body.password;
  }

  await user.save();
  const updatedUser = await User.findById(user._id).select('-password');
  res.json(updatedUser);
});

const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    res.status(404);
    throw new Error('Không tìm thấy người dùng');
  }

  // Prevent deleting yourself
  if (user._id.toString() === req.user._id.toString()) {
    res.status(400);
    throw new Error('Bạn không thể xóa chính mình');
  }

  await user.deleteOne();
  res.json({ message: 'Đã xóa người dùng' });
});

// ========== BLOG MANAGEMENT ==========
const getAllBlogs = asyncHandler(async (req, res) => {
  const { search, status, tag } = req.query;
  const query = {};

  if (search) {
    query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { excerpt: { $regex: search, $options: 'i' } },
    ];
  }

  if (status) {
    query.status = status;
  }

  if (tag) {
    query.tags = { $in: [tag] };
  }

  const blogs = await Blog.find(query)
    .populate('author', 'name avatar role')
    .sort({ createdAt: -1 });

  res.json(blogs);
});

const getBlogById = asyncHandler(async (req, res) => {
  const blog = await Blog.findById(req.params.id).populate('author', 'name avatar role');

  if (!blog) {
    res.status(404);
    throw new Error('Không tìm thấy bài viết');
  }

  res.json(blog);
});

const createBlog = asyncHandler(async (req, res) => {
  const { title, excerpt, content, tags, thumbnail, heroImage, status, featured } = req.body;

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
    tags: tags || [],
    thumbnail,
    heroImage,
    status: status || 'draft',
    featured: featured || false,
    author: req.user._id,
    publishedAt: status === 'published' ? new Date() : null,
    seo: req.body.seo,
  });

  const populatedBlog = await blog.populate('author', 'name avatar role');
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
    'featured',
    'seo',
    'readingTime',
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
  const populatedBlog = await Blog.findById(updatedBlog._id).populate('author', 'name avatar role');
  res.json(populatedBlog);
});

const deleteBlog = asyncHandler(async (req, res) => {
  const blog = await Blog.findById(req.params.id);

  if (!blog) {
    res.status(404);
    throw new Error('Không tìm thấy bài viết');
  }

  await blog.deleteOne();
  res.json({ message: 'Đã xóa bài viết' });
});

// ========== PLACE MANAGEMENT ==========
const getAllPlaces = asyncHandler(async (req, res) => {
  const { search, category, district } = req.query;
  const query = {};

  if (search) {
    query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { summary: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
    ];
  }

  if (category) {
    query.category = category;
  }

  if (district) {
    query.district = district;
  }

  const places = await Place.find(query).sort({ createdAt: -1 });
  res.json(places);
});

const getPlaceById = asyncHandler(async (req, res) => {
  const place = await Place.findById(req.params.id);

  if (!place) {
    res.status(404);
    throw new Error('Không tìm thấy địa điểm');
  }

  res.json(place);
});

const createPlace = asyncHandler(async (req, res) => {
  const { name, summary, description, category } = req.body;

  if (!name || !summary || !description || !category) {
    res.status(400);
    throw new Error('Vui lòng nhập đầy đủ thông tin bắt buộc');
  }

  const place = await Place.create({
    ...req.body,
    slug: `${buildSlug(name)}-${Date.now()}`,
  });

  res.status(201).json(place);
});

const updatePlace = asyncHandler(async (req, res) => {
  const place = await Place.findById(req.params.id);

  if (!place) {
    res.status(404);
    throw new Error('Không tìm thấy địa điểm');
  }

  Object.keys(req.body).forEach((key) => {
    if (req.body[key] !== undefined) {
      place[key] = req.body[key];
    }
  });

  if (req.body.name && req.body.name !== place.name) {
    place.slug = `${buildSlug(req.body.name)}-${Date.now()}`;
  }

  const updatedPlace = await place.save();
  res.json(updatedPlace);
});

const deletePlace = asyncHandler(async (req, res) => {
  const place = await Place.findById(req.params.id);

  if (!place) {
    res.status(404);
    throw new Error('Không tìm thấy địa điểm');
  }

  await place.deleteOne();
  res.json({ message: 'Đã xóa địa điểm' });
});

// ========== FOOD MANAGEMENT ==========
const getAllFoods = asyncHandler(async (req, res) => {
  const { search, category, region } = req.query;
  const query = {};

  if (search) {
    query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
      { summary: { $regex: search, $options: 'i' } },
    ];
  }

  if (category) {
    query.category = category;
  }

  if (region) {
    query.region = region;
  }

  const foods = await Food.find(query).sort({ createdAt: -1 });
  res.json(foods);
});

const getFoodById = asyncHandler(async (req, res) => {
  const food = await Food.findById(req.params.id);

  if (!food) {
    res.status(404);
    throw new Error('Không tìm thấy món ăn');
  }

  res.json(food);
});

const createFood = asyncHandler(async (req, res) => {
  const { name, summary, description, category } = req.body;

  if (!name || !summary || !description || !category) {
    res.status(400);
    throw new Error('Vui lòng nhập đầy đủ thông tin bắt buộc');
  }

  const food = await Food.create({
    ...req.body,
    slug: `${buildSlug(name)}-${Date.now()}`,
  });

  res.status(201).json(food);
});

const updateFood = asyncHandler(async (req, res) => {
  const food = await Food.findById(req.params.id);

  if (!food) {
    res.status(404);
    throw new Error('Không tìm thấy món ăn');
  }

  Object.keys(req.body).forEach((key) => {
    if (req.body[key] !== undefined) {
      food[key] = req.body[key];
    }
  });

  if (req.body.name && req.body.name !== food.name) {
    food.slug = `${buildSlug(req.body.name)}-${Date.now()}`;
  }

  const updatedFood = await food.save();
  res.json(updatedFood);
});

const deleteFood = asyncHandler(async (req, res) => {
  const food = await Food.findById(req.params.id);

  if (!food) {
    res.status(404);
    throw new Error('Không tìm thấy món ăn');
  }

  await food.deleteOne();
  res.json({ message: 'Đã xóa món ăn' });
});

// ========== DASHBOARD STATS ==========
const getDashboardStats = asyncHandler(async (req, res) => {
  const [totalUsers, totalBlogs, totalPlaces, totalFoods, publishedBlogs, draftBlogs] = await Promise.all([
    User.countDocuments(),
    Blog.countDocuments(),
    Place.countDocuments(),
    Food.countDocuments(),
    Blog.countDocuments({ status: 'published' }),
    Blog.countDocuments({ status: 'draft' }),
  ]);

  res.json({
    users: totalUsers,
    blogs: totalBlogs,
    places: totalPlaces,
    foods: totalFoods,
    publishedBlogs,
    draftBlogs,
  });
});

module.exports = {
  // Users
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  // Blogs
  getAllBlogs,
  getBlogById,
  createBlog,
  updateBlog,
  deleteBlog,
  // Places
  getAllPlaces,
  getPlaceById,
  createPlace,
  updatePlace,
  deletePlace,
  // Foods
  getAllFoods,
  getFoodById,
  createFood,
  updateFood,
  deleteFood,
  // Dashboard
  getDashboardStats,
};

