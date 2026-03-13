const jwt = require('jsonwebtoken');
const User = require('../models/User');

const requireAuth = (req, res, next) => {
  const token = req.cookies?.token;
  if (!token) return res.redirect('/auth/login');

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.redirect('/auth/login');
  }
};

const viewAuth = async (req, res, next) => {
  const token = req.cookies?.token;
  res.locals.user = null;
  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded;
      res.locals.user = await User.findById(decoded.id).select('-password');
    } catch (err) {
      console.error(err);
    }
  }
  next();
};

requireAuth.viewAuth = viewAuth;
module.exports = requireAuth;