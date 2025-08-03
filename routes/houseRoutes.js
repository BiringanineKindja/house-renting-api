const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const houseController = require('../controllers/houseController');

router.post('/', auth, houseController.createHouse);         // Créer une maison
router.get('/:id', houseController.getHouse);                // Voir les détails d’une maison
router.patch('/:id', auth, houseController.updateHouse);     // Modifier une maison
router.delete('/:id', auth, houseController.deleteHouse);    // Supprimer une maison
router.get('/', houseController.getAllHouses); // Voir toutes les maisons

module.exports = router;