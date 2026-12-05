import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { env } from '../config/env.js';

// Middleware to protect routes and verify JWT tokens
export const protect = async (req, res, next) => {
  let token;

  // Check if token exists in authorization header
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // Get token from header: "Bearer TOKEN_STRING"
      token = req.headers.authorization.split(' ')[1];

      // Verify token signatures
      const decoded = jwt.verify(token, env.jwtSecret);

      // Fetch user data from token payload and attach to request
      req.user = await User.findById(decoded.id).select('-password');
      
      if (!req.user) {
        return res.status(401).json({ message: 'Not authorized, user not found' });
      }

      next();
    } catch (error) {
      console.error('Auth middleware error:', error);
      res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    res.status(401).json({ message: 'Not authorized, no token provided' });
  }
};
