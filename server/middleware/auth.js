/**
 * Auth middleware
 * - Accepts JWT via Authorization: Bearer <token> OR httpOnly cookie "token"
 * - Verifies token signature and loads user document into req.user
 * - Returns 401 with specific messages for invalid/expired tokens
 *
 * Implementation notes:
 *  - Using cookies enables same-origin browser requests without exposing token to JS
 *  - Header support is kept for non-browser clients (e.g., mobile, CLI)
 */
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const auth = async (req, res, next) => {
  try {
    const headerToken = req.header('Authorization')?.replace('Bearer ', '');
    const cookieToken = req.cookies?.token;
    const token = headerToken || cookieToken;

    if (!token) {
      return res.status(401).json({ success: false, message: 'Access denied. No token provided.' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(401).json({ success: false, message: 'Token is not valid.' });
    }

    req.user = user;
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ success: false, message: 'Invalid token.' });
    }
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ success: false, message: 'Token expired.' });
    }
    res.status(500).json({ success: false, message: 'Server error during authentication.' });
  }
};

module.exports = auth;
