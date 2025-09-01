// server/index.js
const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Connect SQLite database
const db = new sqlite3.Database('./database.db', (err) => {
  if (err) {
    console.error('Error opening database', err.message);
  } else {
    console.log('Connected to SQLite database');
  }
});

// API: Get all customers
app.get('/api/customers', (req, res) => {
  db.all("SELECT * FROM customers", [], (err, rows) => {
    if (err) return res.status(400).json({ error: err.message });
    res.json({ message: "success", data: rows });
  });
});

// API: Get single customer by id
app.get('/api/customers/:id', (req, res) => {
  const { id } = req.params;
  db.get("SELECT * FROM customers WHERE id = ?", [id], (err, row) => {
    if (err) return res.status(400).json({ error: err.message });
    res.json({ message: "success", data: row });
  });
});

// API: Create new customer
app.post('/api/customers', (req, res) => {
  const { first_name, last_name, phone_number } = req.body;
  db.run(
    "INSERT INTO customers (first_name, last_name, phone_number) VALUES (?, ?, ?)",
    [first_name, last_name, phone_number],
    function(err) {
      if (err) return res.status(400).json({ error: err.message });
      res.json({ message: "Customer added", id: this.lastID });
    }
  );
});

// API: Update customer
app.put('/api/customers/:id', (req, res) => {
  const { id } = req.params;
  const { first_name, last_name, phone_number } = req.body;
  db.run(
    "UPDATE customers SET first_name = ?, last_name = ?, phone_number = ? WHERE id = ?",
    [first_name, last_name, phone_number, id],
    function(err) {
      if (err) return res.status(400).json({ error: err.message });
      res.json({ message: "Customer updated" });
    }
  );
});

// API: Delete customer
app.delete('/api/customers/:id', (req, res) => {
  const { id } = req.params;
  db.run("DELETE FROM customers WHERE id = ?", [id], function(err) {
    if (err) return res.status(400).json({ error: err.message });
    res.json({ message: "Customer deleted" });
  });
});

// API: Get all addresses of customer
app.get('/api/customers/:id/addresses', (req, res) => {
  const { id } = req.params;
  db.all("SELECT * FROM addresses WHERE customer_id = ?", [id], (err, rows) => {
    if (err) return res.status(400).json({ error: err.message });
    res.json({ message: "success", data: rows });
  });
});

// API: Add new address
app.post('/api/customers/:id/addresses', (req, res) => {
  const { id } = req.params;
  const { address_details, city, state, pin_code } = req.body;
  db.run(
    "INSERT INTO addresses (customer_id, address_details, city, state, pin_code) VALUES (?, ?, ?, ?, ?)",
    [id, address_details, city, state, pin_code],
    function(err) {
      if (err) return res.status(400).json({ error: err.message });
      res.json({ message: "Address added", id: this.lastID });
    }
  );
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
