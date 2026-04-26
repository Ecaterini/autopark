const db = require('../db');

const getReport = async (req, res) => {
  const { from, to, type } = req.query;

  try {
    let query = '';

    if (type === 'expense') {
      query = `
        SELECT * FROM expense
        WHERE expensedate BETWEEN ? AND ?
      `;
    }

    if (type === 'fuel') {
      query = `
        SELECT * FROM fuel
        WHERE date BETWEEN ? AND ?
      `;
    }

    if (type === 'efficiency') {
      query = `
        SELECT v.model, AVG(f.volume) as avg_fuel
        FROM fuel f
        JOIN vehicle v ON v.id = f.vehicleid
        WHERE f.date BETWEEN ? AND ?
        GROUP BY v.id
      `;
    }

    const [rows] = await db.query(query, [from, to]);

    res.json(rows);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getReport };