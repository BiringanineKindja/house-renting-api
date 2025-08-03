const House = require('../models/House');

exports.createHouse = async (req, res) => {
  try {
    const { title, description, location, price, rooms, available, image_url } = req.body;

    const newHouse = await House.create({
      title,
      description,
      location,
      price,
      rooms,
      available,
      image_url,
      landlord_id: req.user.id, // pris depuis le token
      status: 'pending'
    });

    res.status(201).json({
      status: 201,
      message: "House created successfully",
      data: newHouse
    });

  } catch (error) {
    res.status(500).json({ status: 500, error: error.message });
  }
};

exports.getHouse = async (req, res) => {
  try {
    const house = await House.findById(req.params.id);
    if (!house) {
      return res.status(404).json({ status: 404, error: "House not found" });
    }
    res.status(200).json({ status: 200, message: "House retrieved", data: house });
  } catch (error) {
    res.status(500).json({ status: 500, error: error.message });
  }
};

exports.updateHouse = async (req, res) => {
  try {
    const house = await House.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updated_at: new Date() },
      { new: true }
    );
    res.status(200).json({ status: 200, message: "House updated", data: house });
  } catch (error) {
    res.status(500).json({ status: 500, error: error.message });
  }
};

exports.deleteHouse = async (req, res) => {
  try {
    await House.findByIdAndDelete(req.params.id);
    res.status(200).json({ status: 200, message: "House deleted", data: { message: "Deleted successfully" } });
  } catch (error) {
    res.status(500).json({ status: 500, error: error.message });
  }
};

exports.getAllHouses = async (req, res) => {
  try {
    const { minprice, maxprice } = req.query;
    const filter = {};

    if (minprice) {
      filter.price = { ...filter.price, $gte: parseFloat(minprice) };
    }

    if (maxprice) {
      filter.price = { ...filter.price, $lte: parseFloat(maxprice) };
    }

    const houses = await House.find(filter);

    res.status(200).json({
      status: 200,
      message: 'Filtered house list',
      data: houses
    });

  } catch (error) {
    res.status(500).json({ status: 500, error: error.message });
  }
};