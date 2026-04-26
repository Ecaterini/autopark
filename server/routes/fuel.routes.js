const express = require('express');
const router = express.Router();

const { createFuel, getFuelStats } = require('../controllers/fuel.controller');

// CREATE
router.post('/', createFuel);

// STATS
router.get('/stats', getFuelStats);

module.exports = router;