import express from 'express';
import pool from '../config/database.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Get dealer's installed apps
router.get('/me/apps', authenticateToken, async (req, res) => {
  try {
    const dealerId = req.user.dealerId;
    
    const result = await pool.query(`
      SELECT a.*, i.installed_at, i.config, i.status
      FROM apps a
      JOIN installations i ON a.id = i.app_id
      WHERE i.dealer_id = $1 AND i.status = 'active'
      ORDER BY i.installed_at DESC
    `, [dealerId]);
    
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching dealer apps:', error);
    res.status(500).json({ error: 'Failed to fetch installed apps' });
  }
});

// Get dealer's data subscriptions
router.get('/me/data-subscriptions', authenticateToken, async (req, res) => {
  try {
    const dealerId = req.user.dealerId;
    
    const result = await pool.query(`
      SELECT ds.*, dp.name, dp.description, dp.price_per_call, dp.category
      FROM data_subscriptions ds
      JOIN data_products dp ON ds.data_product_id = dp.id
      WHERE ds.subscriber_id = $1
      ORDER BY ds.created_at DESC
    `, [dealerId]);
    
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching data subscriptions:', error);
    res.status(500).json({ error: 'Failed to fetch data subscriptions' });
  }
});

// Get dealer's usage analytics
router.get('/me/analytics', authenticateToken, async (req, res) => {
  try {
    const dealerId = req.user.dealerId;
    
    const [appsCount, dataUsage, monthlySpend] = await Promise.all([
      pool.query('SELECT COUNT(*) as count FROM installations WHERE dealer_id = $1 AND status = $2', [dealerId, 'active']),
      pool.query(`
        SELECT COUNT(*) as total_calls, SUM(cost) as total_cost
        FROM data_usage du
        JOIN data_subscriptions ds ON du.subscription_id = ds.id
        WHERE ds.subscriber_id = $1 AND du.created_at >= NOW() - INTERVAL '30 days'
      `, [dealerId]),
      pool.query(`
        SELECT SUM(amount) as total
        FROM payments
        WHERE dealer_id = $1 AND created_at >= NOW() - INTERVAL '30 days'
      `, [dealerId])
    ]);
    
    res.json({
      installed_apps: parseInt(appsCount.rows[0].count),
      data_calls_30d: parseInt(dataUsage.rows[0].total_calls || 0),
      data_cost_30d: parseFloat(dataUsage.rows[0].total_cost || 0),
      monthly_spend: parseFloat(monthlySpend.rows[0].total || 0)
    });
  } catch (error) {
    console.error('Error fetching analytics:', error);
    res.status(500).json({ error: 'Failed to fetch analytics' });
  }
});

export default router;
