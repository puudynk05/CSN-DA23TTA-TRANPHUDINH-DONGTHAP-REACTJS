const mongoose = require('mongoose');

const placeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, lowercase: true },
    summary: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true },
    address: { type: String },
    district: { type: String },
    openHours: { type: String },
    ticketPrice: { type: String },
    bestTime: { type: String },
    heroImage: { type: String },
    gallery: [{ type: String }],
    mapEmbed: { type: String },
    geo: {
      lat: Number,
      lng: Number,
    },
    amenities: [{ type: String }],
    experiences: [{ type: String }],
    contact: {
      phone: String,
      email: String,
      website: String,
    },
  },
  { timestamps: true }
);

const Place = mongoose.model('Place', placeSchema);

module.exports = Place;
