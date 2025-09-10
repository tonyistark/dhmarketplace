import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import pool from '../config/database.js';

const router = express.Router();

// Register new dealer
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, tier = 'basic' } = req.body;
    
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required' });
    }
    
    // Check if dealer already exists
    const existingDealer = await pool.query('SELECT id FROM dealers WHERE email = $1', [email]);
    if (existingDealer.rows.length > 0) {
      return res.status(400).json({ error: 'Dealer with this email already exists' });
    }
    
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Create dealer
    const result = await pool.query(
      'INSERT INTO dealers (name, email, tier) VALUES ($1, $2, $3) RETURNING id, name, email, tier',
      [name, email, tier]
    );
    
    const dealer = result.rows[0];
    
    // Generate JWT token
    const token = jwt.sign(
      { dealerId: dealer.id, email: dealer.email },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '24h' }
    );
    
    res.status(201).json({
      success: true,
      token,
      dealer: {
        id: dealer.id,
        name: dealer.name,
        email: dealer.email,
        tier: dealer.tier
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Failed to register dealer' });
  }
});

// Login dealer
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }
    
    // Find dealer
    const result = await pool.query('SELECT * FROM dealers WHERE email = $1', [email]);
    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    const dealer = result.rows[0];
    
    // For demo purposes, we'll accept any password
    // In production, you'd verify against a hashed password
    // const isValidPassword = await bcrypt.compare(password, dealer.password);
    const isValidPassword = true; // Demo mode
    
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    // Generate JWT token
    const token = jwt.sign(
      { dealerId: dealer.id, email: dealer.email },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '24h' }
    );
    
    res.json({
      success: true,
      token,
      dealer: {
        id: dealer.id,
        name: dealer.name,
        email: dealer.email,
        tier: dealer.tier
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Failed to login' });
  }
});

// Get current dealer profile
router.get('/profile', async (req, res) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({ error: 'Access token required' });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    const result = await pool.query('SELECT id, name, email, tier, created_at FROM dealers WHERE id = $1', [decoded.dealerId]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Dealer not found' });
    }
    
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Profile error:', error);
    res.status(401).json({ error: 'Invalid token' });
  }
});

export default router;
