const Booking = require('../models/Booking');
const House = require('../models/House');

exports.createBooking = async (req, res) => {
  try {
    const { house_id } = req.body;

    const house = await House.findById(house_id);
    if (!house || !house.available) {
      return res.status(400).json({ status: 400, error: 'House is not available for booking' });
    }

    const booking = await Booking.create({
      house_id,
      tenant_id: req.user.id,
      status: 'pending',
    });

    res.status(201).json({
      status: 201,
      message: 'Booking created successfully',
      data: booking
    });

  } catch (error) {
    res.status(500).json({ status: 500, error: error.message });
  }
};

exports.getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ tenant_id: req.user.id }).populate('house_id');

    res.status(200).json({
      status: 200,
      message: 'Your bookings',
      data: bookings
    });
  } catch (error) {
    res.status(500).json({ status: 500, error: error.message });
  }
};