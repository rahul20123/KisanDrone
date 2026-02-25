import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { db_connection } from './database.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

// ===== USER ROUTES =====
app.post('/api/auth/register', (req, res) => {
  const { name, email, phone, password, role } = req.body;

  if (!name || !email || !phone || !password || !role) {
    return res.status(400).json({ error: 'All fields required' });
  }

  const query = `INSERT INTO users (name, email, phone, password, role) VALUES (?, ?, ?, ?, ?)`;
  db_connection.run(query, [name, email, phone, password, role], function(err) {
    if (err) {
      return res.status(400).json({ error: 'Email or phone already exists' });
    }
    res.status(201).json({ id: this.lastID, message: 'User registered successfully' });
  });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;

  const query = `SELECT * FROM users WHERE email = ? AND password = ?`;
  db_connection.get(query, [email, password], (err, user) => {
    if (err || !user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    res.json({ id: user.id, name: user.name, email: user.email, role: user.role });
  });
});

app.get('/api/users/:id', (req, res) => {
  const query = `SELECT id, name, email, phone, role, status FROM users WHERE id = ?`;
  db_connection.get(query, [req.params.id], (err, user) => {
    if (err || !user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  });
});

// ===== DRONE ROUTES =====
app.post('/api/drones', (req, res) => {
  const { operator_id, model, registration_number } = req.body;
  
  const query = `INSERT INTO drones (operator_id, model, registration_number, status) 
                 VALUES (?, ?, ?, 'available')`;
  db_connection.run(query, [operator_id, model, registration_number], function(err) {
    if (err) {
      return res.status(400).json({ error: 'Failed to register drone' });
    }
    res.status(201).json({ id: this.lastID, message: 'Drone registered' });
  });
});

app.get('/api/drones/operator/:operator_id', (req, res) => {
  const query = `SELECT * FROM drones WHERE operator_id = ?`;
  db_connection.all(query, [req.params.operator_id], (err, drones) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(drones || []);
  });
});

app.get('/api/drones/available', (req, res) => {
  const query = `SELECT * FROM drones WHERE status = 'available'`;
  db_connection.all(query, (err, drones) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(drones || []);
  });
});

// ===== BOOKING ROUTES =====
app.post('/api/bookings', (req, res) => {
  const { farmer_id, operator_id, drone_id, booking_date, start_time, location, crop_type, service_type, total_amount } = req.body;

  const query = `INSERT INTO bookings 
    (farmer_id, operator_id, drone_id, booking_date, start_time, location, crop_type, service_type, total_amount, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')`;

  db_connection.run(query, 
    [farmer_id, operator_id, drone_id, booking_date, start_time, location, crop_type, service_type, total_amount], 
    function(err) {
      if (err) {
        return res.status(400).json({ error: 'Failed to create booking' });
      }
      res.status(201).json({ id: this.lastID, message: 'Booking created' });
    }
  );
});

app.get('/api/bookings/farmer/:farmer_id', (req, res) => {
  const query = `SELECT * FROM bookings WHERE farmer_id = ? ORDER BY booking_date DESC`;
  db_connection.all(query, [req.params.farmer_id], (err, bookings) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(bookings || []);
  });
});

app.get('/api/bookings/operator/:operator_id', (req, res) => {
  const query = `SELECT * FROM bookings WHERE operator_id = ? ORDER BY booking_date DESC`;
  db_connection.all(query, [req.params.operator_id], (err, bookings) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(bookings || []);
  });
});

app.patch('/api/bookings/:id/status', (req, res) => {
  const { status } = req.body;
  const query = `UPDATE bookings SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`;
  db_connection.run(query, [status, req.params.id], (err) => {
    if (err) {
      return res.status(400).json({ error: 'Failed to update booking' });
    }
    res.json({ message: 'Booking updated' });
  });
});

// ===== PAYMENT ROUTES =====
app.post('/api/payments', (req, res) => {
  const { booking_id, amount, payment_method } = req.body;

  const query = `INSERT INTO payments (booking_id, amount, payment_method, status) 
                 VALUES (?, ?, ?, 'pending')`;
  db_connection.run(query, [booking_id, amount, payment_method], function(err) {
    if (err) {
      return res.status(400).json({ error: 'Failed to process payment' });
    }
    res.status(201).json({ id: this.lastID, message: 'Payment recorded' });
  });
});

app.get('/api/payments/booking/:booking_id', (req, res) => {
  const query = `SELECT * FROM payments WHERE booking_id = ?`;
  db_connection.all(query, [req.params.booking_id], (err, payments) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(payments || []);
  });
});

// ===== WALLET ROUTES =====
app.get('/api/wallet/:user_id', (req, res) => {
  const query = `SELECT balance FROM wallet WHERE user_id = ?`;
  db_connection.get(query, [req.params.user_id], (err, wallet) => {
    if (err || !wallet) {
      return res.status(404).json({ balance: 0 });
    }
    res.json(wallet);
  });
});

app.post('/api/wallet/:user_id/add', (req, res) => {
  const { amount } = req.body;
  const userId = req.params.user_id;

  const query = `UPDATE wallet SET balance = balance + ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ?`;
  db_connection.run(query, [amount, userId], (err) => {
    if (err) {
      return res.status(400).json({ error: 'Failed to add funds' });
    }
    res.json({ message: 'Wallet updated' });
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
