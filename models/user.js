const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  first_name: { type: String, required: true },
  last_name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone_number: { type: String },
  role: {
    type: String,
    enum: ['ADMIN', 'TENANT', 'LANDLORD'],
    default: 'TENANT'
  },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);