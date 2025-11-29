const slugify = require('slugify');
const Place = require('../models/Place');
const asyncHandler = require('../utils/asyncHandler');

const buildSlug = (name) =>
  slugify(name, {
    lower: true,
    locale: 'vi',
    strict: true,
  });

const getPlaces = asyncHandler(async (req, res) => {
  const { category, district, search } = req.query;
  const query = {};

  if (category) {
    query.category = category;
  }
  if (district) {
    query.district = district;
  }
  if (search) {
    query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { summary: { $regex: search, $options: 'i' } },
    ];
  }

  const places = await Place.find(query).sort({ name: 1 });
  res.json(places);
});

const getPlaceBySlug = asyncHandler(async (req, res) => {
  const place = await Place.findOne({ slug: req.params.slug });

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
    place[key] = req.body[key];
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
  res.json({ message: 'Đã xoá địa điểm' });
});

module.exports = {
  getPlaces,
  getPlaceBySlug,
  createPlace,
  updatePlace,
  deletePlace,
};
