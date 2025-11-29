const slugify = require('slugify');
const Food = require('../models/Food');
const asyncHandler = require('../utils/asyncHandler');

const buildSlug = (name) =>
  slugify(name, {
    lower: true,
    locale: 'vi',
    strict: true,
  });

const getFoods = asyncHandler(async (req, res) => {
  const { category, region, search, featured } = req.query;
  const query = {};

  if (category) {
    query.category = category;
  }
  if (region) {
    query.region = region;
  }
  if (featured === 'true') {
    query.featured = true;
  }
  if (search) {
    query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
      { summary: { $regex: search, $options: 'i' } },
    ];
  }

  const foods = await Food.find(query).sort({ name: 1 });
  res.json(foods);
});

const getFoodBySlug = asyncHandler(async (req, res) => {
  const food = await Food.findOne({ slug: req.params.slug });

  if (!food) {
    res.status(404);
    throw new Error('Không tìm thấy món ăn');
  }

  res.json(food);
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
    food[key] = req.body[key];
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
  res.json({ message: 'Đã xoá món ăn' });
});

module.exports = {
  getFoods,
  getFoodBySlug,
  getFoodById,
  createFood,
  updateFood,
  deleteFood,
};

