const request = require('supertest');
const app = require('../server'); // Assure-toi d'exporter ton app dans server.js
const mongoose = require('mongoose');

describe('Auth Endpoints', () => {
  it('should register a new user', async () => {
    const res = await request(app)
      .post('/auth/signup')
      .send({
        first_name: 'Test',
        last_name: 'User',
        email: 'testuser@example.com',
        password: 'testpass123',
        phone_number: '1234567890',
        role: 'TENANT'
      });

    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('data');
    expect(res.body.data).toHaveProperty('email', 'testuser@example.com');
  });
});

afterAll(async () => {
  await mongoose.connection.close();
});