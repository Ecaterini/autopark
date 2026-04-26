// Import required modules
const express = require('express');
const cors = require('cors');
const db = require('./db');
const authRoutes = require('./routes/authRoutes');
const tripsheetRoutes = require('./routes/tripsheet.routes');
const maintenanceRoutes = require('./routes/maintenance.routes');
const vehicleRoutes = require('./routes/vehicle.routes');
const repairRoutes = require('./routes/repair.routes');
const documentRoutes = require('./routes/document.routes');
const fuelRoutes = require('./routes/fuel.routes');
const expenseRoutes = require('./routes/expense.routes');
const driverRoutes = require('./routes/driver.routes');
const reportRoutes = require('./routes/report.routes');
require('dotenv').config();

// Create express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

//Routes
app.use('/api/auth', authRoutes);
app.use('/api', tripsheetRoutes);
app.use('/maintenance', maintenanceRoutes);
app.use('/vehicles', vehicleRoutes);
app.use('/repair', repairRoutes);
app.use('/documents', documentRoutes);
app.use('/fuel', fuelRoutes);
app.use('/expense', expenseRoutes);
app.use('/drivers', driverRoutes);
app.use('/reports', reportRoutes);
// Test route
app.get('/', (req, res) => {
    res.send('Server is running');
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});
// Test DB connection
app.get('/test-db', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT 1');
        res.send('Database works!');
    } catch (error) {
        console.error(error);
        res.status(500).send('Database error');
    }
});