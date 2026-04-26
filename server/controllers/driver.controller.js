const db = require('../db');

const createDriver = async (req, res) => {
  const { PIB, birthdate, experience, hiredate } = req.body;

  try {
    
    if (!PIB || !birthdate || !experience || !hiredate) {
      return res.status(400).json({ message: 'Заповніть всі поля' });
    }

    const [existing] = await db.query(
      `SELECT * FROM employee 
       WHERE PIB = ? AND birthdate = ? AND role = 'driver'`,
      [PIB, birthdate]
    );

    if (existing.length > 0) {
      return res.status(400).json({
        message: 'Водій з такими даними вже існує'
      });
    }

    await db.query(
      `INSERT INTO employee (PIB, birthdate, experience, registrationdate, role)
       VALUES (?, ?, ?, ?, 'driver')`,
      [PIB, birthdate, experience, hiredate]
    );

    res.json({ message: 'Водія додано' });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { createDriver };