// server.js
const express = require('express');
const mysql = require('mysql2');
const app = express();
const port=5500;


// Enable JSON parsing for POST requests
app.use(express.json());

// --- DATABASE CONNECTION ---
const db = mysql.createConnection({
  host: 'localhost',          // Change if your DB host is different
  user: 'root',      // Your DB username
  password: '24851',  // Your DB password
  database: 'musicdb'   // Your DB name
});

db.connect(err => {
  if (err) {
    console.error('Database connection error:', err);
  } else {
    console.log('Database connected successfully!');
  }
});

// --- ROUTES ---

// Root route


// Example: Get all users
app.get('users', (req, res) => {
  const sql = 'SELECT * FROM users'; // Replace 'users' with your table name
  db.query(sql, (err, result) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.json(result);
    }
  });
});

// Example: Add a new user
app.post('users', (req, res) => {
  const user = req.body; // expects {name: '...', email: '...'}
  const sql = 'INSERT INTO users SET ?';
  db.query(sql, user, (err, result) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.send('User added successfully!');
    }
  });
});

// Example: Update a user by ID
app.put('users:id', (req, res) => {
  const userId = req.params.id;
  const updates = req.body; // expects {name: '...', email: '...'}
  const sql = 'UPDATE users SET ? WHERE id = ?';
  db.query(sql, [updates, userId], (err, result) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.send('User updated successfully!');
    }
  });
});

// Example: Delete a user by ID
app.delete('users:id', (req, res) => {
  const userId = req.params.id;
  const sql = 'DELETE FROM users WHERE id = ?';
  db.query(sql, [userId], (err, result) => {
    if (err) {
      res.status(500).send(err);
    } else {
      res.send('User deleted successfully!');
    }
  });
});

// --- START SERVER ---
app.listen(port, () => {
  console.log("🚀 Server running at http://localhost:5500");
});