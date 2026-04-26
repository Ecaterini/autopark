const express = require('express');
const router = express.Router();

const {
  getVehicles,
  getVehicleById,
  updateVehicle,
  createVehicle,
  writeOffVehicle
} = require('../controllers/vehicle.controller');

// GET all vehicles
router.get('/', getVehicles);

// CREATE vehicle
router.post('/', createVehicle);

// GET one vehicle
router.get('/:id', getVehicleById);

// UPDATE vehicle
router.put('/:id', updateVehicle);
router.put('/:id/writeoff', writeOffVehicle);
module.exports = router;