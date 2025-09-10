import express from 'express';
import pool from '../config/database.js';
import { authenticateToken, requireTier } from '../middleware/auth.js';
import { validateDataProduct } from '../middleware/validation.js';

const router = express.Router();

// Get all data products
router.get('/', async (req, res) => {
  try {
    const { category, search, limit = 20, offset = 0 } = req.query;
    
    let query = `
      SELECT dp.*, d.name as provider_name, d.tier as provider_tier,
             COUNT(ds.id) as subscriber_count
      FROM data_products dp
      LEFT JOIN dealers d ON dp.provider_id = d.id
      LEFT JOIN data_subscriptions ds ON dp.id = ds.data_product_id
      WHERE dp.is_active = true
    `;
    
    const params = [];
    let paramIndex = 1;
    
    if (category) {
      query += ` AND dp.category = $${paramIndex}`;
      params.push(category);
      paramIndex++;
    }
    
    if (search) {
      query += ` AND (dp.name ILIKE $${paramIndex} OR dp.description ILIKE $${paramIndex})`;
      params.push(`%${search}%`);
      paramIndex++;
    }
    
    query += `
      GROUP BY dp.id, d.name, d.tier
      ORDER BY subscriber_count DESC, dp.created_at DESC
      LIMIT $${paramIndex} OFFSET $${paramIndex + 1}
    `;
    params.push(limit, offset);
    
    const result = await pool.query(query, params);
    
    res.json({
      data_products: result.rows,
      pagination: {
        limit: parseInt(limit),
        offset: parseInt(offset),
        total: result.rows.length
      }
    });
  } catch (error) {
    console.error('Error fetching data products:', error);
    res.status(500).json({ error: 'Failed to fetch data products' });
  }
});

// Get data product by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const result = await pool.query(`
      SELECT dp.*, d.name as provider_name, d.tier as provider_tier,
             COUNT(ds.id) as subscriber_count
      FROM data_products dp
      LEFT JOIN dealers d ON dp.provider_id = d.id
      LEFT JOIN data_subscriptions ds ON dp.id = ds.data_product_id
      WHERE dp.id = $1 AND dp.is_active = true
      GROUP BY dp.id, d.name, d.tier
    `, [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Data product not found' });
    }
    
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching data product:', error);
    res.status(500).json({ error: 'Failed to fetch data product' });
  }
});

// Subscribe to data product (requires authentication)
router.post('/:id/subscribe', authenticateToken, async (req, res) => {
  try {
    const { id: dataProductId } = req.params;
    const dealerId = req.user.dealerId;
    const { subscription_type = 'pay-per-use', monthly_limit } = req.body;
    
    // Check if data product exists
    const productCheck = await pool.query('SELECT id FROM data_products WHERE id = $1 AND is_active = true', [dataProductId]);
    if (productCheck.rows.length === 0) {
      return res.status(404).json({ error: 'Data product not found' });
    }
    
    // Check if already subscribed
    const existingSubscription = await pool.query(
      'SELECT * FROM data_subscriptions WHERE subscriber_id = $1 AND data_product_id = $2',
      [dealerId, dataProductId]
    );
    
    if (existingSubscription.rows.length > 0) {
      return res.status(400).json({ error: 'Already subscribed to this data product' });
    }
    
    // Create subscription
    await pool.query(
      'INSERT INTO data_subscriptions (subscriber_id, data_product_id, subscription_type, monthly_limit) VALUES ($1, $2, $3, $4)',
      [dealerId, dataProductId, subscription_type, monthly_limit]
    );
    
    res.json({ success: true, message: 'Subscribed successfully' });
  } catch (error) {
    console.error('Error subscribing to data product:', error);
    res.status(500).json({ error: 'Failed to subscribe' });
  }
});

// Query data product (requires authentication and subscription)
router.post('/:id/query', authenticateToken, async (req, res) => {
  try {
    const { id: dataProductId } = req.params;
    const dealerId = req.user.dealerId;
    const { query_params = {} } = req.body;
    
    // Check subscription
    const subscriptionResult = await pool.query(`
      SELECT ds.*, dp.price_per_call, dp.sample_data
      FROM data_subscriptions ds
      JOIN data_products dp ON ds.data_product_id = dp.id
      WHERE ds.subscriber_id = $1 AND ds.data_product_id = $2
    `, [dealerId, dataProductId]);
    
    if (subscriptionResult.rows.length === 0) {
      return res.status(403).json({ error: 'Subscription required to query this data product' });
    }
    
    const subscription = subscriptionResult.rows[0];
    
    // Check monthly limit if applicable
    if (subscription.monthly_limit) {
      const currentMonth = new Date().toISOString().slice(0, 7); // YYYY-MM
      const usageResult = await pool.query(`
        SELECT SUM(calls_count) as total_calls
        FROM data_usage
        WHERE subscription_id = $1 AND DATE_TRUNC('month', created_at) = $2
      `, [subscription.id, currentMonth + '-01']);
      
      const currentUsage = parseInt(usageResult.rows[0]?.total_calls || 0);
      if (currentUsage >= subscription.monthly_limit) {
        return res.status(429).json({ error: 'Monthly usage limit exceeded' });
      }
    }
    
    // For demo purposes, return sample data with some variations
    const sampleData = subscription.sample_data;
    const responseData = {
      ...sampleData,
      timestamp: new Date().toISOString(),
      query_id: Math.random().toString(36).substr(2, 9)
    };
    
    // Track usage
    await pool.query(
      'INSERT INTO data_usage (subscription_id, calls_count, cost) VALUES ($1, $2, $3)',
      [subscription.id, 1, subscription.price_per_call]
    );
    
    // Update subscription calls count
    await pool.query(
      'UPDATE data_subscriptions SET calls_made = calls_made + 1 WHERE id = $1',
      [subscription.id]
    );
    
    res.json({
      success: true,
      data: responseData,
      cost: subscription.price_per_call,
      remaining_calls: subscription.monthly_limit ? subscription.monthly_limit - (subscription.calls_made + 1) : null
    });
  } catch (error) {
    console.error('Error querying data product:', error);
    res.status(500).json({ error: 'Failed to query data product' });
  }
});

// Create data product (requires premium tier)
router.post('/', authenticateToken, requireTier('premium'), validateDataProduct, async (req, res) => {
  try {
    const dealerId = req.user.dealerId;
    const { name, description, category, price_per_call, sample_data, schema_definition } = req.body;
    
    const result = await pool.query(`
      INSERT INTO data_products (name, description, provider_id, category, price_per_call, sample_data, schema_definition)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *
    `, [name, description, dealerId, category, price_per_call, sample_data, schema_definition]);
    
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creating data product:', error);
    res.status(500).json({ error: 'Failed to create data product' });
  }
});

// Get data product categories
router.get('/meta/categories', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT category, COUNT(*) as count
      FROM data_products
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
