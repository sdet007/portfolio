const sqlite3 = require('sqlite3').verbose();

// 1. Connect to a file-based database
const db = new sqlite3.Database('./tasks.db', (err) => {
    if (err) {
        console.error('Error opening database ' + err.message);
    } else {
        console.log('Connected to the SQLite database.');

        // 2. Create Tasks Table
        db.run(`CREATE TABLE IF NOT EXISTS tasks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT,
            completed INTEGER
        )`, (err) => {
            if (err) console.error("Error creating tasks table:", err);
            else console.log("Tasks table ready.");
        });

        // 3. Create Users Table
        db.run(`CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT UNIQUE,
            password TEXT
        )`, (err) => {
            if (err) console.error("Error creating users table:", err);
            else console.log("Users table ready.");
        });
    }
});

module.exports = db;
