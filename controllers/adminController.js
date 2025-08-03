const House = require('../models/House');
const User = require('../models/user');

exports.updateHouseStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!['approved', 'rejected'].includes(status)) {
      return res.status(400).json({ status: 400, error: 'Invalid status' });
    }

    const house = await House.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!house) {
      return res.status(404).json({ status: 404, error: 'House not found' });
    }

    res.status(200).json({
      status: 200,
      message: `House ${status} successfully`,
      data: house
    });

  } catch (error) {
    res.status(500).json({ status: 500, error: error.message });
  }
};

exports.updateUserRole = async (req, res) => {
  try {
    const { role } = req.body;

    if (!['ADMIN', 'TENANT', 'LANDLORD'].includes(role)) {
      return res.status(400).json({ status: 400, error: 'Invalid role' });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ status: 404, error: 'User not found' });
    }

    res.status(200).json({
      status: 200,
      message: `User role updated to ${role}`,
      data: user
    });

  } catch (error) {
    res.status(500).json({ status: 500, error: error.message });
  }
};