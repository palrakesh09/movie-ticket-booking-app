const mongoose = require('mongoose');

const showSchema = new mongoose.Schema({
  movie: { type: mongoose.Schema.Types.ObjectId, ref: 'Movie' },
  theatre: { type: mongoose.Schema.Types.ObjectId, ref: 'Theatre' },
  screen: { type: mongoose.Schema.Types.ObjectId, ref: 'Screen' },
  showTime: Date,
  price: Number
});

module.exports = mongoose.model('Show', showSchema);