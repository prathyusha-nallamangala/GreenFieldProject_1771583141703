const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // Get token from header
      token = req.headers.authorization.split(' ')[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Attach user from the token to the request
      req.user = await User.findById(decoded.id).select('-password');

      next();
    } catch (error) {
      console.error(error);
      res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    res.status(401).json({ message: 'Not authorized, no token' });
  }
};

const authorize = (...roles) => {
  return (req, res, next) => {
    // Assuming req.user has been populated by the `protect` middleware
    // and req.user.roles is an array of Mongoose ObjectIds or objects with a 'name' field
    if (!req.user || !req.user.roles) {
      return res.status(403).json({ message: 'Not authorized to access this route' });
    }

    const userRoleNames = req.user.roles.map(role => role.name || role);

    const hasRequiredRole = roles.some(role => userRoleNames.includes(role));

    if (hasRequiredRole) {
      next();
    } else {
      res.status(403).json({ message: 'Not authorized to access this route' });
    }
  };
};

module.exports = { protect, authorize };