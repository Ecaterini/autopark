// Import express
const express = require('express');
const router = express.Router();

// Import controller
const { login } = require('../controllers/authController');

// Login route
router.post('/login', login);

module.exports = router;