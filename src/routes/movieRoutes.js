const express = require('express');
const router = express.Router();
const movieController = require('../controllers/movieController');

router.get('/', movieController.getHomePage);
router.get('/movie/:id', movieController.getMovieDetails);

module.exports = router;
