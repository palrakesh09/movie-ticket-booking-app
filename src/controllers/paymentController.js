const Booking = require('../models/Booking');

exports.getCheckoutPage = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.bookingId).populate({
            path: 'show',
            populate: ['movie', 'theatre']
        });

        if (!booking) return res.status(404).send('Booking not found');
        if (booking.user.toString() !== req.user.id) return res.status(403).send('Unauthorized');

        // Auto-cancel if it's already confirmed? Or just show ticket.
        if (booking.paymentStatus === 'Confirmed') {
            return res.redirect('/booking/my-bookings');
        }

        res.render('user/checkout', { booking });
    } catch (error) {
        console.error(error);
        res.status(500).send('Server Error');
    }
};

exports.processPayment = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.bookingId);

        if (!booking) return res.status(404).send('Booking not found');
        if (booking.user.toString() !== req.user.id) return res.status(403).send('Unauthorized');

        // Simulate Payment Gateway logic here. Assuming success:
        booking.paymentStatus = 'Confirmed';
        await booking.save();

        res.redirect('/booking/my-bookings');
    } catch (error) {
        console.error(error);
        res.status(500).send('Server Error');
    }
};
