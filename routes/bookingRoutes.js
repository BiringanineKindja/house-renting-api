const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const bookingController = require('../controllers/bookingController');

// Créer une réservation
router.post('/', auth, bookingController.createBooking);

// Voir les réservations de l’utilisateur
router.get('/', auth, bookingController.getMyBookings);

module.exports = router;