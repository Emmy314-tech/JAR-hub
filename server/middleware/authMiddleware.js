const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Checkpoint 1: Protects routes from logged-out users
const protect = async (req, res, next) => {
  let token;

  // Check if the user sent a token in their headers
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // Extract the token string
      token = req.headers.authorization.split(' ')[1];

      // Decode and verify the token using your secret key
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Find the user in the database using the ID inside the token (but leave out the password)
      req.user = await User.findById(decoded.id).select('-password');

      // 'next()' tells Express to let the user move forward to the requested page!
      return next();
    } catch (error) {
      return res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    return res.status(401).json({ message: 'Not authorized, no token provided' });
  }
};

// Checkpoint 2: Only lets users pass if their role is 'admin'
const admin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ message: 'Access denied: Administrators only' });
  }
};

module.exports = { protect, admin };

