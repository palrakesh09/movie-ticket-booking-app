const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');
const requireAuth = require('../middlewares/authMiddleware');

router.get('/my-bookings', requireAuth, bookingController.getUserBookings);
router.get('/select-seats/:showId', bookingController.getSeatSelection);
router.post('/create', requireAuth, bookingController.createBooking);
router.post('/cancel/:id', requireAuth, bookingController.cancelBooking);

module.exports = router;
