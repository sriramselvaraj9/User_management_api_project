const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { validateUser, validateUpdateUser } = require('../middleware/validation');

// GET /users - List users with filters
router.get('/', userController.getUsers);

// GET /users/:id - Get single user
router.get('/:id', userController.getUserById);

// POST /users - Create user
router.post('/', validateUser, userController.createUser);

// PUT /users/:id - Update user
router.put('/:id', validateUpdateUser, userController.updateUser);

// DELETE /users/:id - Delete user
router.delete('/:id', userController.deleteUser);

module.exports = router;
