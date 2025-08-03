const mongoose = require('mongoose');

const houseSchema = new mongoose.Schema({
  title: { type: String },
  description: { type: String, required: true },
  location: { type: String, required: true },
  price: { type: Number, required: true },
  rooms: { type: Number },
  available: { type: Boolean, default: true },
  image_url: { type: String },
  landlord_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
}, { timestamps: true });

module.exports = mongoose.model('House', houseSchema);