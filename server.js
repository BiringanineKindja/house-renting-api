const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/database');

dotenv.config();
connectDB();

const app = express();
app.use(express.json());

// Import des routes
const houseRoutes = require('./routes/houseRoutes');
const authRoutes = require('./routes/authRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const adminRoutes = require('./routes/adminRoutes');
const errorHandler = require('./middleware/errorHandler');

// Routes
app.use('/auth', authRoutes);
app.use('/houses', houseRoutes);
app.use('/bookings', bookingRoutes);
app.use('/admin', adminRoutes);

// Route de test
app.get('/', (req, res) => {
  res.send('Welcome to House Renting API');
});

// Middleware de gestion des erreurs (à mettre à la fin)
app.use(errorHandler);

// Lancer le serveur seulement si ce n’est pas un test
const PORT = process.env.PORT || 5000;
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

// Export pour les tests
module.exports = app;