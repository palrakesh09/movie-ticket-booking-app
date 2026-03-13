const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
require('dotenv').config();

const connectDB = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');
const movieRoutes = require('./routes/movieRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const authMiddleware = require('./middlewares/authMiddleware');

connectDB();

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(express.static('public'));
app.use(authMiddleware.viewAuth);

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use('/auth', authRoutes);
app.use('/admin', adminRoutes);
app.use('/', movieRoutes);
app.use('/booking', bookingRoutes);
app.use('/payment', paymentRoutes);

module.exports = app;