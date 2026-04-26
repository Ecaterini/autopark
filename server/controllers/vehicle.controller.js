const db = require('../db');

// GET all
const getVehicles = async (req, res) => {
  const [rows] = await db.query('SELECT * FROM vehicle');
  res.json(rows);
};

// GET by id
const getVehicleById = async (req, res) => {
  const [rows] = await db.query(
    'SELECT * FROM vehicle WHERE id = ?',
    [req.params.id]
  );
  res.json(rows[0]);
};
// CREATE
const createVehicle = async (req, res) => {
  const {
    VINcode,
    statenumber,
    brand,
    model,
    productionyear,
    tankcapacity,
    typeid,
    mileage,
    status
  } = req.body;

  try {
    //  check VIN
    const [vinCheck] = await db.query(
      'SELECT * FROM vehicle WHERE VINcode = ?',
      [VINcode]
    );

    if (vinCheck.length > 0) {
      return res.json({ error: 'VIN вже існує' });
    }

    //  check statenumber
    const [numCheck] = await db.query(
      'SELECT * FROM vehicle WHERE statenumber = ?',
      [statenumber]
    );

    if (numCheck.length > 0) {
      return res.json({ error: 'Держномер вже існує' });
    }

    // insert
  await db.query(
  `INSERT INTO vehicle 
  (VINcode, statenumber, model, productionyear, tankcapacity, typeid, mileage, status)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
  [VINcode, statenumber, model, productionyear, tankcapacity, typeid, mileage, status]
);

    res.json({ message: 'OK' });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// UPDATE
const updateVehicle = async (req, res) => {
  const { model, statenumber, productionyear, tankcapacity } = req.body;

  await db.query(
    `UPDATE vehicle 
     SET model=?, statenumber=?, productionyear=?, tankcapacity=? 
     WHERE id=?`,
    [model, statenumber, productionyear, tankcapacity, req.params.id]
  );

  res.send('Updated');
};
// WRITE OFF
const writeOffVehicle = async (req, res) => {
  const { id } = req.params;

  try {
    await db.query(
      'UPDATE vehicle SET status = ? WHERE id = ?',
      ['списаний', id]
    );

    res.json({ message: 'OK' });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = {
  getVehicles,
  getVehicleById,
  updateVehicle,
  createVehicle,
  writeOffVehicle
};