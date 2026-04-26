// Import DB
const db = require('../db');

// Create repair
const createRepair = async (req, res) => {
  const { vehicleid, typeid, description, amount, startdate, finishdate } = req.body;

  try {
    await db.query(
      `INSERT INTO repair (vehicleid, typeid, description, amount, startdate, finishdate)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [vehicleid, typeid, description, amount, startdate, finishdate]
    );

    res.json({ message: 'Repair created' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get repair types
const getRepairTypes = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT id, title FROM repairtype');
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  createRepair,
  getRepairTypes
};