const db = require('../db');

// CREATE fuel record
const createFuel = async (req, res) => {
  const { vehicleid, date, volume, amount } = req.body;

  try {
    await db.query(
      'INSERT INTO fuel (vehicleid, date, volume, amount) VALUES (?, ?, ?, ?)',
      [vehicleid, date, volume, amount]
    );

    res.json({ message: 'Saved' });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// GET stats
const getFuelStats = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        v.model,
        AVG(f.volume) AS avg_fuel
      FROM fuel f
      JOIN vehicle v ON v.id = f.vehicleid
      GROUP BY v.id
    `);

    res.json(rows);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = { 
  createFuel,
  getFuelStats
};