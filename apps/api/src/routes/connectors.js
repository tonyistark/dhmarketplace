import express from 'express';
import pool from '../config/database.js';
import { authenticateToken } from '../middleware/auth.js';
import { validateConnector } from '../middleware/validation.js';

const router = express.Router();

// Get all public connectors
router.get('/', async (req, res) => {
  try {
    const { type, search, limit = 20, offset = 0 } = req.query;
    
    let query = `
      SELECT c.*, d.name as creator_name, c.downloads
      FROM connectors c
      LEFT JOIN dealers d ON c.created_by = d.id
      WHERE c.is_public = true
    `;
    
    const params = [];
    let paramIndex = 1;
    
    if (type) {
      query += ` AND c.type = $${paramIndex}`;
      params.push(type);
      paramIndex++;
    }
    
    if (search) {
      query += ` AND (c.name ILIKE $${paramIndex} OR c.description ILIKE $${paramIndex})`;
      params.push(`%${search}%`);
      paramIndex++;
    }
    
    query += `
      ORDER BY c.downloads DESC, c.created_at DESC
      LIMIT $${paramIndex} OFFSET $${paramIndex + 1}
    `;
    params.push(limit, offset);
    
    const result = await pool.query(query, params);
    
    res.json({
      connectors: result.rows,
      pagination: {
        limit: parseInt(limit),
        offset: parseInt(offset),
        total: result.rows.length
      }
    });
  } catch (error) {
    console.error('Error fetching connectors:', error);
    res.status(500).json({ error: 'Failed to fetch connectors' });
  }
});

// Get connector by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const result = await pool.query(`
      SELECT c.*, d.name as creator_name
      FROM connectors c
      LEFT JOIN dealers d ON c.created_by = d.id
      WHERE c.id = $1 AND c.is_public = true
    `, [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Connector not found' });
    }
    
    // Increment download count
    await pool.query('UPDATE connectors SET downloads = downloads + 1 WHERE id = $1', [id]);
    
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching connector:', error);
    res.status(500).json({ error: 'Failed to fetch connector' });
  }
});

// Create new connector (requires authentication)
router.post('/', authenticateToken, validateConnector, async (req, res) => {
  try {
    const dealerId = req.user.dealerId;
    const { name, description, type, config_schema, template_code, is_public = false } = req.body;
    
    const result = await pool.query(`
      INSERT INTO connectors (name, description, type, config_schema, template_code, created_by, is_public)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *
    `, [name, description, type, config_schema, template_code, dealerId, is_public]);
    
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creating connector:', error);
    res.status(500).json({ error: 'Failed to create connector' });
  }
});

// Get connector types
router.get('/meta/types', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT type, COUNT(*) as count
      FROM connectors
      WHERE is_public = true
      GROUP BY type
      ORDER BY count DESC
    `);
    
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching connector types:', error);
    res.status(500).json({ error: 'Failed to fetch connector types' });
  }
});

// Get my connectors (requires authentication)
router.get('/me/connectors', authenticateToken, async (req, res) => {
  try {
    const dealerId = req.user.dealerId;
    
    const result = await pool.query(`
      SELECT * FROM connectors
      WHERE created_by = $1
      ORDER BY created_at DESC
    `, [dealerId]);
    
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching my connectors:', error);
    res.status(500).json({ error: 'Failed to fetch your connectors' });
  }
});

export default router;
