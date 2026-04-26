const express = require('express');
const router = express.Router();

const {
  createExpense,
  getExpenseTypes
} = require('../controllers/expense.controller');

router.post('/', createExpense);
router.get('/types', getExpenseTypes);

module.exports = router;