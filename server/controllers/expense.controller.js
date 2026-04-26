const db = require('../db');

// CREATE expense
const createExpense = async (req, res) => {
  const { vehicleid, typeid, amount, expensedate } = req.body;

  try {
    await db.query(
      'INSERT INTO expense (vehicleid, typeid, amount, expensedate) VALUES (?, ?, ?, ?)',
      [vehicleid, typeid, amount, expensedate]
    );

    res.json({ message: 'Saved' });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// GET types
const getExpenseTypes = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM expensetype');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = {
  createExpense,
  getExpenseTypes
};