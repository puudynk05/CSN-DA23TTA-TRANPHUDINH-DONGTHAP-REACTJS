const mongoose = require('mongoose');

const foodSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, lowercase: true },
    description: { type: String, required: true },
    summary: { type: String, required: true },
    category: { type: String, required: true }, // món chính, món phụ, đồ uống, bánh kẹo, etc.
    priceRange: { type: String }, // giá rẻ, trung bình, cao cấp
    location: { type: String }, // nơi nổi tiếng với món này
    specialty: { type: String }, // đặc sản của vùng nào
    image: { type: String },
    heroImage: { type: String },
    gallery: [{ type: String }],
    ingredients: [{ type: String }], // nguyên liệu
    cookingMethod: { type: String }, // phương pháp nấu
    servingSize: { type: String }, // khẩu phần
    nutritionInfo: {
      calories: Number,
      protein: Number,
      carbs: Number,
      fat: Number,
    },
    tags: [{ type: String }],
    featured: { type: Boolean, default: false },
    region: { type: String }, // vùng miền: Bắc, Trung, Nam
  },
  { timestamps: true }
);

const Food = mongoose.model('Food', foodSchema);

module.exports = Food;

