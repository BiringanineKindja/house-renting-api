const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { signup, signin } = require('../controllers/authController');

// Route d'inscription
router.post('/signup', signup);

router.post('/signin', signin);

module.exports = router;


