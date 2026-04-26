// server/routes/document.routes.js

const express = require('express');
const router = express.Router();

const { getDocuments } = require('../controllers/document.controller');

router.get('/', getDocuments);

module.exports = router;