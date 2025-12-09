const Sneaker = require("../models/Sneaker");

// GET all sneakers with filtering and search
exports.getAllSneakers = async (req, res) => {
  try {
    const { brand, minPrice, search } = req.query;

    // Build query object
    let query = {};

    // Filter by brand
    if (brand) {
      query.brand = brand;
    }

    // Filter by minimum price
    if (minPrice) {
      query.resalePrice = { $gte: parseFloat(minPrice) };
    }

    // Search by model name (case-insensitive)
    if (search) {
      query.modelName = { $regex: search, $options: "i" };
    }

    const sneakers = await Sneaker.find(query);
    res.json(sneakers);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// GET single sneaker by ID
exports.getSneakerById = async (req, res) => {
  try {
    const sneaker = await Sneaker.findById(req.params.id);

    if (!sneaker) {
      return res.status(404).json({ message: "Sneaker not found" });
    }

    res.json(sneaker);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// POST create new sneaker (Admin only)
exports.createSneaker = async (req, res) => {
  try {
    const sneaker = new Sneaker(req.body);
    await sneaker.save();

    res.status(201).json({
      message: "Sneaker created successfully",
      sneaker,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// PUT update sneaker (Admin only)
exports.updateSneaker = async (req, res) => {
  try {
    const sneaker = await Sneaker.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!sneaker) {
      return res.status(404).json({ message: "Sneaker not found" });
    }

    res.json({
      message: "Sneaker updated successfully",
      sneaker,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// DELETE sneaker (Admin only)
exports.deleteSneaker = async (req, res) => {
  try {
    const sneaker = await Sneaker.findByIdAndDelete(req.params.id);

    if (!sneaker) {
      return res.status(404).json({ message: "Sneaker not found" });
    }

    res.json({ message: "Sneaker deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
