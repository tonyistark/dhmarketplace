import jwt from 'jsonwebtoken';
import pool from '../config/database.js';

export const authenticateToken = async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    
    // Verify dealer still exists and is active
    const dealerResult = await pool.query('SELECT * FROM dealers WHERE id = $1', [decoded.dealerId]);
    
    if (dealerResult.rows.length === 0) {
      return res.status(401).json({ error: 'Invalid token' });
    }

    req.user = {
      dealerId: decoded.dealerId,
      email: decoded.email,
      tier: dealerResult.rows[0].tier
    };
    
    next();
  } catch (error) {
    console.error('Token verification error:', error);
    return res.status(403).json({ error: 'Invalid or expired token' });
  }
};

export const requireTier = (requiredTier) => {
  return (req, res, next) => {
    const tierLevels = { basic: 1, premium: 2, enterprise: 3 };
    const userTierLevel = tierLevels[req.user.tier] || 0;
    const requiredTierLevel = tierLevels[requiredTier] || 0;

    if (userTierLevel < requiredTierLevel) {
      return res.status(403).json({ 
        error: `${requiredTier} tier required for this feature` 
      });
    }

    next();
  };
};
