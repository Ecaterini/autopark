const express = require('express');
const router = express.Router();

const {
  getVehicles,
  getDrivers,
  createTripsheet
} = require('../controllers/tripsheet.controller');

// GET vehicles
router.get('/vehicles', getVehicles);

// GET drivers
router.get('/drivers', getDrivers);

// POST tripsheet
router.post('/tripsheet', createTripsheet);

module.exports = router;