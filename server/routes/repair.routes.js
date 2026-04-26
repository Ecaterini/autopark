const express = require('express');
const router = express.Router();

const {
  createRepair,
  getRepairTypes
} = require('../controllers/repair.controller');

// POST repair
router.post('/', createRepair);

// GET repair types
router.get('/types', getRepairTypes);

module.exports = router;