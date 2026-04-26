const express = require('express');
const router = express.Router();
const { createMaintenance } = require('../controllers/maintenance.controller');

router.post('/', createMaintenance);

module.exports = router;