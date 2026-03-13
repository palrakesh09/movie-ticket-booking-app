const express = require('express');
const router = express.Router();

const auth = require('../middlewares/authMiddleware');
const role = require('../middlewares/roleMiddleware');
const adminController = require('../controllers/adminController');

router.get('/dashboard', auth, role('admin'), adminController.dashboard);
router.get('/add-movie', auth, role('admin'), adminController.addMoviePage);
router.post('/add-movie', auth, role('admin'), adminController.addMovie);

router.get('/edit-movie/:id', auth, role('admin'), adminController.editMoviePage);
router.post('/edit-movie/:id', auth, role('admin'), adminController.editMovie);
router.post('/delete-movie/:id', auth, role('admin'), adminController.deleteMovie);

router.get('/theatres', auth, role('admin'), adminController.theatrePage);
router.post('/add-theatre', auth, role('admin'), adminController.addTheatre);
router.get('/edit-theatre/:id', auth, role('admin'), adminController.editTheatrePage);
router.post('/edit-theatre/:id', auth, role('admin'), adminController.editTheatre);
router.post('/delete-theatre/:id', auth, role('admin'), adminController.deleteTheatre);

router.get('/screens', auth, role('admin'), adminController.screenPage);
router.post('/add-screen', auth, role('admin'), adminController.addScreen);
router.get('/edit-screen/:id', auth, role('admin'), adminController.editScreenPage);
router.post('/edit-screen/:id', auth, role('admin'), adminController.editScreen);
router.post('/delete-screen/:id', auth, role('admin'), adminController.deleteScreen);

router.get('/show', auth, role('admin'), adminController.showPage);
router.post('/add-show', auth, role('admin'), adminController.addShow);
router.get('/edit-show/:id', auth, role('admin'), adminController.editShowPage);
router.post('/edit-show/:id', auth, role('admin'), adminController.editShow);
router.post('/delete-show/:id', auth, role('admin'), adminController.deleteShow);

module.exports = router;