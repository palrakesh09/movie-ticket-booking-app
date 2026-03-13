const User = require('../models/User');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
  await User.create(req.body);
  res.redirect('/auth/login');
};

exports.getLoginPage = (req, res) => {
  res.render('user/login');
};

exports.getRegisterPage = (req, res) => {
  res.render('user/register');
};

exports.login = async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user || !(await user.matchPassword(req.body.password))) {
    return res.render('user/login', { error: 'Invalid credentials' });
  }

  const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET);
  res.cookie('token', token).redirect('/');
};

exports.logout = (req, res) => {
  res.clearCookie('token').redirect('/');
};