const Booking = require('../models/Booking');
const Show = require('../models/Show');

exports.getSeatSelection = async (req, res) => {
    try {
        const showId = req.params.showId;
        const show = await Show.findById(showId)
            .populate('movie')
            .populate('theatre')
            .populate('screen');

        if (!show) return res.status(404).send('Show not found');

        // Find all confirmed or pending bookings for this show to determine booked seats
        const existingBookings = await Booking.find({ show: showId });
        let bookedSeats = [];
        existingBookings.forEach(booking => {
            bookedSeats = bookedSeats.concat(booking.seats);
        });

        res.render('user/seat-selection', { show, bookedSeats });
    } catch (error) {
        console.error(error);
        res.status(500).send('Server Error');
    }
};

exports.createBooking = async (req, res) => {
    try {
        const { showId, seats } = req.body; // seats from client should be array of seat numbers e.g. ["A1", "A2"]
        let selectedSeats = [];
        if (typeof seats === 'string') {
            selectedSeats.push(seats);
        } else if (Array.isArray(seats)) {
            selectedSeats = seats;
        }

        if (selectedSeats.length === 0) {
            return res.status(400).send('No seats selected');
        }

        const show = await Show.findById(showId);
        if (!show) return res.status(404).send('Show not found');

        const totalAmount = show.price * selectedSeats.length;

        const booking = await Booking.create({
            user: req.user.id,
            show: showId,
            seats: selectedSeats,
            totalAmount,
            paymentStatus: 'Pending'
        });

        res.redirect(`/payment/checkout/${booking._id}`);
    } catch (error) {
        console.error(error);
        res.status(500).send('Server Error');
    }
};

exports.getUserBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ user: req.user.id })
            .populate({
                path: 'show',
                populate: ['movie', 'theatre', 'screen']
            })
            .sort({ createdAt: -1 });
        res.render('user/my-bookings', { bookings });
    } catch (error) {
        console.error(error);
        res.status(500).send('Server Error');
    }
};

exports.cancelBooking = async (req, res) => {
    try {
        const bookingId = req.params.id;
        const booking = await Booking.findOne({ _id: bookingId, user: req.user.id });
        
        if (!booking) {
            return res.status(404).send('Booking not found');
        }
        
        await Booking.findByIdAndDelete(bookingId);
        res.redirect('/booking/my-bookings');
    } catch (error) {
        console.error(error);
        res.status(500).send('Server Error');
    }
};
