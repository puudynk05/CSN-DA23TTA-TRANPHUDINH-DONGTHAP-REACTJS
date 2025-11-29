const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');
const generateToken = require('../utils/generateToken');
const bcrypt = require('bcryptjs');

const buildUserPayload = (user, token) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  avatar: user.avatar,
  bio: user.bio,
  location: user.location,
  favoriteBlogs: user.favoriteBlogs,
  savedPlaces: user.savedPlaces,
  token,
});

const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    res.status(400);
    throw new Error('Vui lòng nhập đầy đủ họ tên, email và mật khẩu');
  }

  const userExists = await User.findOne({ email });

  if (userExists) {
    res.status(400);
    throw new Error('Email đã tồn tại trong hệ thống');
  }

  try {
    // Hash password before creating user
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    
    // Create user with already-hashed password (pre-save hook will detect it's already hashed)
    const user = await User.create({ name, email, password: hashedPassword });
    const token = generateToken(user._id);
    res.status(201).json(buildUserPayload(user, token));
  } catch (error) {
    console.error('Registration error details:', {
      message: error.message,
      name: error.name,
      code: error.code,
      errors: error.errors,
      stack: error.stack,
    });
    
    // Handle MongoDB duplicate key error
    if (error.code === 11000) {
      const duplicateField = Object.keys(error.keyPattern || {})[0];
      res.status(400);
      throw new Error(`${duplicateField === 'email' ? 'Email' : 'Dữ liệu'} đã tồn tại trong hệ thống`);
    }
    
    // Handle validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors || {}).map(err => err.message).join(', ');
      res.status(400);
      throw new Error(messages || 'Dữ liệu không hợp lệ');
    }
    
    // Handle other errors - ensure status is set
    if (res.statusCode === 200) {
      res.status(500);
    }
    throw error;
  }
});

const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });

  if (!user || !(await user.matchPassword(password))) {
    res.status(401);
    throw new Error('Email hoặc mật khẩu không đúng');
  }

  const token = generateToken(user._id);
  res.json(buildUserPayload(user, token));
});

const adminLogin = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });

  if (!user || !(await user.matchPassword(password))) {
    res.status(401);
    throw new Error('Email hoặc mật khẩu không đúng');
  }

  if (user.role !== 'admin') {
    res.status(403);
    throw new Error('Chỉ quản trị viên mới có thể đăng nhập vào trang quản trị');
  }

  const token = generateToken(user._id);
  res.json(buildUserPayload(user, token));
});

const getProfile = asyncHandler(async (req, res) => {
  res.json(buildUserPayload(req.user));
});

const updateProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (!user) {
    res.status(404);
    throw new Error('Không tìm thấy người dùng');
  }

  const updatableFields = ['name', 'avatar', 'bio', 'location', 'socials'];
  updatableFields.forEach((field) => {
    if (req.body[field] !== undefined) {
      user[field] = req.body[field];
    }
  });

  if (req.body.password) {
    user.password = req.body.password;
  }

  await user.save();
  res.json(buildUserPayload(user));
});

module.exports = {
  registerUser,
  loginUser,
  adminLogin,
  getProfile,
  updateProfile,
};
