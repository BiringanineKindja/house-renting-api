#  House Renting API

Cette API permet de gérer la location de maisons, avec des utilisateurs, des réservations, une authentification et un espace d'administration.

##  Fonctionnalités principales
- Authentification avec JWT
- Gestion des utilisateurs (signup / signin)
- Réservation de maisons
- Rôles (admin, client)
- API REST complète

##  Technologies utilisées
- Node.js
- Express.js
- MongoDB avec Mongoose
- JWT pour la sécurité
- Jest pour les tests unitaires

## Installation

```bash
npm install
npm run dev

## variable denvironement
PORT=5000
MONGO_URI=ton_url_mongodb
JWT_SECRET=ton_secret_pour_jwt

## lancer les test
npm test

## structure du projet
house-renting-api/
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── tests/
├── .env
├── server.js
├── package.json
└── README.md

## realiser par

Biringanine Dorah KINDJA
Étudiante en Génie Logiciel –21393/20323- UNILAK

