const mongoose = require('mongoose');

const screenSchema = new mongoose.Schema({
  theatre: { type: mongoose.Schema.Types.ObjectId, ref: 'Theatre' },
  name: String,
  totalSeats: Number
});

module.exports = mongoose.model('Screen', screenSchema);