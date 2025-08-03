const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const adminController = require('../controllers/adminController');

// Middleware pour vérifier si l’utilisateur est admin
const checkAdmin = (req, res, next) => {
  if (req.user.role !== 'ADMIN') {
    return res.status(403).json({ status: 403, error: 'Access denied. Admin only.' });
  }
  next();
};

// Approuver ou rejeter une maison
router.patch('/houses/:id', auth, checkAdmin, adminController.updateHouseStatus);
// Modifier le rôle d’un utilisateur
router.patch('/users/:id', auth, checkAdmin, adminController.updateUserRole);

module.exports = router;