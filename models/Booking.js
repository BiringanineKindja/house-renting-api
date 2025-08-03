const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  house_id: { type: mongoose.Schema.Types.ObjectId, ref: 'House', required: true },
  tenant_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  booking_date: { type: Date, default: Date.now },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled'],
    default: 'pending'
  }
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);