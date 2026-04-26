const db = require('../db');

// get vehicles
exports.getVehicles = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT id, model FROM vehicle');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('error');
  }
};

// get drivers
exports.getDrivers = async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT id, PIB FROM employee WHERE role = 'driver'"
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('error');
  }
};

// create tripsheet
exports.createTripsheet = async (req, res) => {
  try {
    const {
      vehicleid,
      driverid,
      sheetdate,
      start_mileage,
      end_mileage,
      aim,
      place
    } = req.body;

    const distance = end_mileage - start_mileage;

    await db.query(
      `INSERT INTO tripsheet 
      (sheetdate, start_mileage, end_mileage, distance, vehicleid, place, aim, driverid, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        sheetdate,
        start_mileage,
        end_mileage,
        distance,
        vehicleid,
        place,
        aim,
        driverid,
        'active'
      ]
    );

    res.json({ message: 'saved' });

  } catch (err) {
    console.error(err);
    res.status(500).send('error');
  }
};