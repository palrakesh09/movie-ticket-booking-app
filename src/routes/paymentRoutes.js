const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');
const requireAuth = require('../middlewares/authMiddleware');

router.get('/checkout/:bookingId', requireAuth, paymentController.getCheckoutPage);
router.post('/process/:bookingId', requireAuth, paymentController.processPayment);

module.exports = router;
