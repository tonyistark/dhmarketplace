import express from 'express';
import pool from '../config/database.js';
import { validateApp } from '../middleware/validation.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Get all apps with optional filtering
router.get('/', async (req, res) => {
  try {
    const { category, search, limit = 20, offset = 0 } = req.query;
    
    let query = `
      SELECT a.*, v.name as vendor_name, v.company as vendor_company,
             COALESCE(AVG(r.rating), 0) as avg_rating,
             COUNT(r.id) as review_count,
             COUNT(i.dealer_id) as install_count
      FROM apps a
      LEFT JOIN vendors v ON a.vendor_id = v.id
      LEFT JOIN reviews r ON a.id = r.app_id
      LEFT JOIN installations i ON a.id = i.app_id AND i.status = 'active'
      WHERE a.is_active = true
    `;
    
    const params = [];
    let paramIndex = 1;
    
    if (category) {
      query += ` AND a.category = $${paramIndex}`;
      params.push(category);
      paramIndex++;
    }
    
    if (search) {
      query += ` AND (a.name ILIKE $${paramIndex} OR a.description ILIKE $${paramIndex})`;
      params.push(`%${search}%`);
      paramIndex++;
    }
    
    query += `
      GROUP BY a.id, v.name, v.company
      ORDER BY install_count DESC, avg_rating DESC
      LIMIT $${paramIndex} OFFSET $${paramIndex + 1}
    `;
    params.push(limit, offset);
    
    const result = await pool.query(query, params);
    
    res.json({
      apps: result.rows,
      pagination: {
        limit: parseInt(limit),
        offset: parseInt(offset),
        total: result.rows.length
      }
    });
  } catch (error) {
    console.error('Error fetching apps:', error);
    res.status(500).json({ error: 'Failed to fetch apps' });
  }
});

// Get single app by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const appQuery = `
      SELECT a.*, v.name as vendor_name, v.company as vendor_company,
             COALESCE(AVG(r.rating), 0) as avg_rating,
             COUNT(r.id) as review_count,
             COUNT(i.dealer_id) as install_count
      FROM apps a
      LEFT JOIN vendors v ON a.vendor_id = v.id
      LEFT JOIN reviews r ON a.id = r.app_id
      LEFT JOIN installations i ON a.id = i.app_id AND i.status = 'active'
      WHERE a.id = $1 AND a.is_active = true
      GROUP BY a.id, v.name, v.company
    `;
    
    const reviewsQuery = `
      SELECT r.*, d.name as dealer_name
      FROM reviews r
      JOIN dealers d ON r.dealer_id = d.id
      WHERE r.app_id = $1
      ORDER BY r.created_at DESC
      LIMIT 10
    `;
    
    const [appResult, reviewsResult] = await Promise.all([
      pool.query(appQuery, [id]),
      pool.query(reviewsQuery, [id])
    ]);
    
    if (appResult.rows.length === 0) {
      return res.status(404).json({ error: 'App not found' });
    }
    
    const app = appResult.rows[0];
    app.recent_reviews = reviewsResult.rows;
    
    res.json(app);
  } catch (error) {
    console.error('Error fetching app:', error);
    res.status(500).json({ error: 'Failed to fetch app' });
  }
});

// Install app (requires authentication)
router.post('/:id/install', authenticateToken, async (req, res) => {
  try {
    const { id: appId } = req.params;
    const dealerId = req.user.dealerId;
    const { config = {} } = req.body;
    
    // Check if app exists
    const appCheck = await pool.query('SELECT id FROM apps WHERE id = $1 AND is_active = true', [appId]);
    if (appCheck.rows.length === 0) {
      return res.status(404).json({ error: 'App not found' });
    }
    
    // Check if already installed
    const existingInstall = await pool.query(
      'SELECT * FROM installations WHERE dealer_id = $1 AND app_id = $2',
      [dealerId, appId]
    );
    
    if (existingInstall.rows.length > 0) {
      return res.status(400).json({ error: 'App already installed' });
    }
    
    // Install the app
    await pool.query(
      'INSERT INTO installations (dealer_id, app_id, config) VALUES ($1, $2, $3)',
      [dealerId, appId, JSON.stringify(config)]
    );
    
    res.json({ success: true, message: 'App installed successfully' });
  } catch (error) {
    console.error('Error installing app:', error);
    res.status(500).json({ error: 'Failed to install app' });
  }
});

// Uninstall app (requires authentication)
router.delete('/:id/install', authenticateToken, async (req, res) => {
  try {
    const { id: appId } = req.params;
    const dealerId = req.user.dealerId;
    
    const result = await pool.query(
      'UPDATE installations SET status = $1 WHERE dealer_id = $2 AND app_id = $3',
      ['inactive', dealerId, appId]
    );
    
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Installation not found' });
    }
    
    res.json({ success: true, message: 'App uninstalled successfully' });
  } catch (error) {
    console.error('Error uninstalling app:', error);
    res.status(500).json({ error: 'Failed to uninstall app' });
  }
});

// Add review (requires authentication)
router.post('/:id/reviews', authenticateToken, async (req, res) => {
  try {
    const { id: appId } = req.params;
    const dealerId = req.user.dealerId;
    const { rating, comment } = req.body;
    
    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ error: 'Rating must be between 1 and 5' });
    }
    
    // Check if dealer has installed the app
    const installCheck = await pool.query(
      'SELECT id FROM installations WHERE dealer_id = $1 AND app_id = $2 AND status = $3',
      [dealerId, appId, 'active']
    );
    
    if (installCheck.rows.length === 0) {
      return res.status(400).json({ error: 'You must install the app before reviewing it' });
    }
    
    // Check if already reviewed
    const existingReview = await pool.query(
      'SELECT id FROM reviews WHERE dealer_id = $1 AND app_id = $2',
      [dealerId, appId]
    );
    
    if (existingReview.rows.length > 0) {
      // Update existing review
      await pool.query(
        'UPDATE reviews SET rating = $1, comment = $2, created_at = NOW() WHERE dealer_id = $3 AND app_id = $4',
        [rating, comment, dealerId, appId]
      );
    } else {
      // Create new review
      await pool.query(
        'INSERT INTO reviews (app_id, dealer_id, rating, comment) VALUES ($1, $2, $3, $4)',
        [appId, dealerId, rating, comment]
      );
    }
    
    res.json({ success: true, message: 'Review submitted successfully' });
  } catch (error) {
    console.error('Error submitting review:', error);
    res.status(500).json({ error: 'Failed to submit review' });
  }
});

// Get app categories
router.get('/meta/categories', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT category, COUNT(*) as count
      FROM apps
      WHERE is_active = true
      GROUP BY category
      ORDER BY count DESC
    `);
    
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
});

export default router;
