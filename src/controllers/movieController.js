const Movie = require('../models/Movie');
const Show = require('../models/Show');

exports.getHomePage = async (req, res) => {
    try {
        const movies = await Movie.find();
        res.render('user/home', { movies });
    } catch (error) {
        console.error(error);
        res.status(500).send('Server Error');
    }
};

exports.getMovieDetails = async (req, res) => {
    try {
        const movie = await Movie.findById(req.params.id);
        if (!movie) return res.status(404).send('Movie not found');

        // Find all shows for this movie and populate theatre and screen details
        const shows = await Show.find({ movie: movie._id })
            .populate('theatre')
            .populate('screen')
            .sort({ showTime: 1 });

        res.render('user/movie-details', { movie, shows });
    } catch (error) {
        console.error(error);
        res.status(500).send('Server Error');
    }
};
