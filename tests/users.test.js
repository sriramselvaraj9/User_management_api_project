const request = require('supertest');
const app = require('../src/app');
const fs = require('fs').promises;
const path = require('path');

const DATA_FILE = path.join(__dirname, '../src/data/users.json');

describe('User Management API', () => {
  let userId;
  
  // Clear test data before each test
  beforeEach(async () => {
    try {
      await fs.writeFile(DATA_FILE, JSON.stringify([], null, 2));
    } catch (error) {
      // File might not exist yet
    }
  });

  describe('GET /', () => {
    it('should return health check message', async () => {
      const res = await request(app).get('/');
      expect(res.status).toBe(200);
      expect(res.body.message).toBe('User Management API - UP');
    });
  });

  describe('POST /users', () => {
    it('should create a new user', async () => {
      const userData = {
        name: 'John Doe',
        email: 'john@example.com',
        age: 30,
        phone: '1234567890'
      };

      const res = await request(app)
        .post('/users')
        .send(userData);

      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.name).toBe(userData.name);
      expect(res.body.data.email).toBe(userData.email);
      expect(res.body.data.id).toBeDefined();
      
      userId = res.body.data.id;
    });

    it('should reject user with missing required fields', async () => {
      const res = await request(app)
        .post('/users')
        .send({ name: 'John Doe' });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.error).toContain('Missing required fields');
    });

    it('should reject user with invalid email', async () => {
      const res = await request(app)
        .post('/users')
        .send({
          name: 'John Doe',
          email: 'invalid-email',
          age: 30
        });

      expect(res.status).toBe(400);
      expect(res.body.error).toContain('Invalid email format');
    });

    it('should reject user with invalid age', async () => {
      const res = await request(app)
        .post('/users')
        .send({
          name: 'John Doe',
          email: 'john@example.com',
          age: 200
        });

      expect(res.status).toBe(400);
      expect(res.body.error).toContain('Age must be a number between 0 and 150');
    });

    it('should reject duplicate email', async () => {
      const userData = {
        name: 'John Doe',
        email: 'john@example.com',
        age: 30
      };

      // Create first user
      await request(app).post('/users').send(userData);

      // Try to create duplicate
      const res = await request(app).post('/users').send(userData);

      expect(res.status).toBe(409);
      expect(res.body.error).toContain('Email already exists');
    });
  });

  describe('GET /users', () => {
    beforeEach(async () => {
      // Create test users
      const users = [
        { name: 'Alice Smith', email: 'alice@example.com', age: 25, phone: '' },
        { name: 'Bob Johnson', email: 'bob@example.com', age: 35, phone: '' },
        { name: 'Charlie Brown', email: 'charlie@example.com', age: 28, phone: '' }
      ];

      for (const user of users) {
        await request(app).post('/users').send(user);
      }
    });

    it('should return all users', async () => {
      const res = await request(app).get('/users');

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.length).toBe(3);
    });

    it('should filter users by search term', async () => {
      const res = await request(app)
        .get('/users')
        .query({ search: 'Alice' });

      expect(res.status).toBe(200);
      expect(res.body.count).toBe(1);
      expect(res.body.data[0].name).toBe('Alice Smith');
    });

    it('should search by email', async () => {
      const res = await request(app)
        .get('/users')
        .query({ search: 'bob@example.com' });

      expect(res.status).toBe(200);
      expect(res.body.count).toBe(1);
      expect(res.body.data[0].email).toBe('bob@example.com');
    });

    it('should sort users by name in ascending order', async () => {
      const res = await request(app)
        .get('/users')
        .query({ sort: 'name', order: 'asc' });

      expect(res.status).toBe(200);
      expect(res.body.data[0].name).toBe('Alice Smith');
      expect(res.body.data[1].name).toBe('Bob Johnson');
      expect(res.body.data[2].name).toBe('Charlie Brown');
    });

    it('should sort users by name in descending order', async () => {
      const res = await request(app)
        .get('/users')
        .query({ sort: 'name', order: 'desc' });

      expect(res.status).toBe(200);
      expect(res.body.data[0].name).toBe('Charlie Brown');
      expect(res.body.data[1].name).toBe('Bob Johnson');
      expect(res.body.data[2].name).toBe('Alice Smith');
    });
  });

  describe('GET /users/:id', () => {
    beforeEach(async () => {
      const userData = {
        name: 'John Doe',
        email: 'john@example.com',
        age: 30
      };

      const res = await request(app).post('/users').send(userData);
      userId = res.body.data.id;
    });

    it('should return user by id', async () => {
      const res = await request(app).get(`/users/${userId}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.id).toBe(userId);
      expect(res.body.data.name).toBe('John Doe');
    });

    it('should return 404 for non-existent user', async () => {
      const res = await request(app).get('/users/invalid-id');

      expect(res.status).toBe(404);
      expect(res.body.error).toContain('User not found');
    });
  });

  describe('PUT /users/:id', () => {
    beforeEach(async () => {
      const userData = {
        name: 'John Doe',
        email: 'john@example.com',
        age: 30
      };

      const res = await request(app).post('/users').send(userData);
      userId = res.body.data.id;
    });

    it('should update user', async () => {
      const updateData = {
        name: 'Jane Doe',
        age: 31
      };

      const res = await request(app)
        .put(`/users/${userId}`)
        .send(updateData);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.name).toBe('Jane Doe');
      expect(res.body.data.age).toBe(31);
    });

    it('should return 404 for non-existent user', async () => {
      const res = await request(app)
        .put('/users/invalid-id')
        .send({ name: 'Jane Doe' });

      expect(res.status).toBe(404);
      expect(res.body.error).toContain('User not found');
    });

    it('should reject duplicate email on update', async () => {
      // Create second user
      await request(app).post('/users').send({
        name: 'Alice Smith',
        email: 'alice@example.com',
        age: 25
      });

      // Try to update first user with second user's email
      const res = await request(app)
        .put(`/users/${userId}`)
        .send({ email: 'alice@example.com' });

      expect(res.status).toBe(409);
      expect(res.body.error).toContain('Email already exists');
    });
  });

  describe('DELETE /users/:id', () => {
    beforeEach(async () => {
      const userData = {
        name: 'John Doe',
        email: 'john@example.com',
        age: 30
      };

      const res = await request(app).post('/users').send(userData);
      userId = res.body.data.id;
    });

    it('should delete user', async () => {
      const res = await request(app).delete(`/users/${userId}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.message).toContain('User deleted successfully');

      // Verify user is deleted
      const getRes = await request(app).get(`/users/${userId}`);
      expect(getRes.status).toBe(404);
    });

    it('should return 404 when deleting non-existent user', async () => {
      const res = await request(app).delete('/users/invalid-id');

      expect(res.status).toBe(404);
      expect(res.body.error).toContain('User not found');
    });
  });
});
