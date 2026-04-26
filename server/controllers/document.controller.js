// server/controllers/document.controller.js

const db = require('../db');

const getDocuments = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        document.id,
        employee.PIB AS driver,
        documenttype.title AS type,
        document.finishdate
      FROM document
      JOIN employee ON document.employeeid = employee.id
      JOIN documenttype ON document.typeid = documenttype.id
    `);

    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getDocuments };