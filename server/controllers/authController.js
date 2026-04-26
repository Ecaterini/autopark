// Import database
const db = require('../db');

// Login function
const login = async (req, res) => {
    const { login, password } = req.body;

    try {
        // Check user in database
        const [rows] = await db.query(
            'SELECT * FROM employee WHERE login = ? AND password = ?',
            [login, password]
        );

        if (rows.length === 0) {
            return res.status(401).json({ message: 'Невірний логін або пароль' });
        }

        // Return user data
        res.json({
            message: 'Успішний вхід',
            user: rows[0]
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Помилка сервера' });
    }
};

module.exports = { login };