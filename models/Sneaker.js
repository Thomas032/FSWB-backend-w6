const mongoose = require('mongoose');

const sneakerSchema = new mongoose.Schema({
  modelName: {
    type: String,
    required: true,
    trim: true
  },
  brand: {
    type: String,
    required: true,
    trim: true
  },
  size: {
    type: Number,
    required: true
  },
  retailPrice: {
    type: Number,
    required: true
  },
  resalePrice: {
    type: Number,
    required: true
  },
  releaseDate: {
    type: Date
  },
  isInStock: {
    type: Boolean,
    default: true
  },
  condition: {
    type: String,
    enum: ['Deadstock', 'Near Deadstock', 'Used'],
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Sneaker', sneakerSchema);
