const db = require('../db');

// create maintenance record
const createMaintenance = async (req, res) => {
  const { vehicleid, startdate, amount } = req.body;

  try {
    await db.query(
      'INSERT INTO maintenance (vehicleid, startdate, amount) VALUES (?, ?, ?)',
      [vehicleid, startdate, amount]
    );

    res.json({ message: 'Maintenance added' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { createMaintenance };