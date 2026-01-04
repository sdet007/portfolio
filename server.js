const express = require('express');
const db = require('./database');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const app = express();

const PORT = 3000;
const SECRET_KEY = 'my_super_secret_key'; // In real apps, use process.env.SECRET_KEY

// Middleware (Order matters!)
app.use(express.static('public')); // Serve the frontend
app.use(express.json()); // Parse JSON


// --- MIDDLEWARE: The "Bouncer" ---
const authenticateToken = (req, res, next) => {
    // 1. Get the token from the header (Authorization: Bearer <token>)
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Get the part after "Bearer"

    if (!token) {
        return res.status(401).json({ message: 'Access Denied: No Token Provided!' });
    }

    // 2. Verify the token
    jwt.verify(token, SECRET_KEY, (err, user) => {
        if (err) {
            return res.status(403).json({ message: 'Access Denied: Invalid Token!' });
        }
        // 3. If valid, attach user info to request and let them pass
        req.user = user;
        next();
    });
};

// --- AUTH ROUTE 1: Register ---
app.post('/register', (req, res) => {
    const { email, password } = req.body;

    // Hash the password (encrypt it)
    const hashedPassword = bcrypt.hashSync(password, 8);

    db.run("INSERT INTO users (email, password) VALUES (?, ?)", [email, hashedPassword], function (err) {
        if (err) {
            return res.status(400).json({ error: "User already exists or invalid data" });
        }
        res.status(201).json({ message: "User created successfully" });
    });
});

// --- AUTH ROUTE 2: Login ---
app.post('/login', (req, res) => {
    const { email, password } = req.body;

    // 1. Find user by email
    db.get("SELECT * FROM users WHERE email = ?", [email], (err, user) => {
        if (err || !user) {
            return res.status(400).json({ message: "User not found" });
        }

        // 2. Check password matches the hash
        const isValidPassword = bcrypt.compareSync(password, user.password);
        if (!isValidPassword) {
            return res.status(401).json({ message: "Invalid password" });
        }

        // 3. Determine the user's role (admin if email is 'admin@test.com', else user)
        const role = (email === 'admin@test.com') ? 'admin' : 'user';

        // 4. Generate Token (The "ID Card") with role
        const token = jwt.sign({ id: user.id, email: user.email, role: role }, SECRET_KEY, { expiresIn: '1h' });
        res.json({ token: token });
    });
});

// --- PUBLIC ROUTE ---
app.get('/', (req, res) => {
    res.send('<h1>Task Manager API (Auth Edition)</h1><p>POST /register to start.</p>');
});

// --- PROTECTED ROUTES (Need Token) ---

// GET all Tasks (Public or Protected? Let's make it Protected to show off)
app.get('/tasks', authenticateToken, (req, res) => {
    db.all("SELECT * FROM tasks", [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows.map(r => ({ ...r, completed: !!r.completed })));
    });
});

// POST: Add a new Task
app.post('/tasks', authenticateToken, (req, res) => {
    const { title } = req.body;
    db.run("INSERT INTO tasks (title, completed) VALUES (?, ?)", [title, 0], function (err) {
        if (err) return res.status(400).json({ error: err.message });
        res.status(201).json({ id: this.lastID, title, completed: false });
    });
});

// PUT: Update a Task (Mark as Done/Undone)
app.put('/tasks/:id', authenticateToken, (req, res) => {
    const { completed } = req.body;
    const { id } = req.params;

    db.run("UPDATE tasks SET completed = ? WHERE id = ?", [completed ? 1 : 0, id], function (err) {
        if (err) return res.status(400).json({ error: err.message });
        if (this.changes === 0) return res.status(404).json({ message: 'Task not found' });
        res.json({ message: 'Task updated successfully' });
    });
});

// DELETE: Remove a Task (Only Admin can delete?)
// For now, any logged in user can delete.
app.delete('/tasks/:id', authenticateToken, (req, res) => {
    // Only 'admin' role can delete tasks
    if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Access Denied: Only Admins can delete tasks!' });
    }

    db.run("DELETE FROM tasks WHERE id = ?", req.params.id, function (err) {
        if (err) return res.status(400).json({ error: err.message });
        if (this.changes === 0) return res.status(404).json({ message: 'Task not found' });
        res.json({ message: 'Task deleted successfully' });
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
