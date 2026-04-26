const express = require('express');
const router = express.Router();

const { createDriver } = require('../controllers/driver.controller');

router.post('/', createDriver);

module.exports = router;