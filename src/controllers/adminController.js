const Movie = require('../models/Movie');
const Theatre = require('../models/Theatre');
const Screen = require('../models/Screen');
const Show = require('../models/Show');

exports.dashboard = async (req, res) => {
  const movies = await Movie.find();
  res.render('admin/dashboard', { movies });
};

exports.addMoviePage = (req, res) => {
  res.render('admin/add-movie');
};

exports.addMovie = async (req, res) => {
  await Movie.create(req.body);
  res.redirect('/admin/dashboard');
};

exports.editMoviePage = async (req, res) => {
  const movie = await Movie.findById(req.params.id);
  res.render('admin/edit-movie', { movie });
};

exports.editMovie = async (req, res) => {
  await Movie.findByIdAndUpdate(req.params.id, req.body);
  res.redirect('/admin/dashboard');
};

exports.deleteMovie = async (req, res) => {
  await Movie.findByIdAndDelete(req.params.id);
  res.redirect('/admin/dashboard');
};

exports.theatrePage = async (req, res) => {
  const theatres = await Theatre.find();
  res.render('admin/theatre', { theatres });
};

exports.addTheatre = async (req, res) => {
  await Theatre.create(req.body);
  res.redirect('/admin/theatres');
};

exports.editTheatrePage = async (req, res) => {
  const theatre = await Theatre.findById(req.params.id);
  res.render('admin/edit-theatre', { theatre });
};

exports.editTheatre = async (req, res) => {
  await Theatre.findByIdAndUpdate(req.params.id, req.body);
  res.redirect('/admin/theatres');
};

exports.deleteTheatre = async (req, res) => {
  await Theatre.findByIdAndDelete(req.params.id);
  res.redirect('/admin/theatres');
};

exports.screenPage = async (req, res) => {
  const theatres = await Theatre.find();
  const screens = await Screen.find().populate('theatre');
  res.render('admin/screen', { theatres, screens });
};

exports.addScreen = async (req, res) => {
  await Screen.create(req.body);
  res.redirect('/admin/screens');
};

exports.editScreenPage = async (req, res) => {
  const theatres = await Theatre.find();
  const screen = await Screen.findById(req.params.id);
  res.render('admin/edit-screen', { theatres, screen });
};

exports.editScreen = async (req, res) => {
  await Screen.findByIdAndUpdate(req.params.id, req.body);
  res.redirect('/admin/screens');
};

exports.deleteScreen = async (req, res) => {
  await Screen.findByIdAndDelete(req.params.id);
  res.redirect('/admin/screens');
};

exports.showPage = async (req, res) => {
  const movies = await Movie.find();
  const theatres = await Theatre.find();
  const screens = await Screen.find();
  const shows = await Show.find().populate('movie theatre screen');
  res.render('admin/show', { movies, theatres, screens, shows });
};

exports.addShow = async (req, res) => {
  await Show.create(req.body);
  res.redirect('/admin/show');
};

exports.editShowPage = async (req, res) => {
  const movies = await Movie.find();
  const theatres = await Theatre.find();
  const screens = await Screen.find();
  const show = await Show.findById(req.params.id);
  res.render('admin/edit-show', { movies, theatres, screens, show });
};

exports.editShow = async (req, res) => {
  await Show.findByIdAndUpdate(req.params.id, req.body);
  res.redirect('/admin/show');
};

exports.deleteShow = async (req, res) => {
  await Show.findByIdAndDelete(req.params.id);
  res.redirect('/admin/show');
};