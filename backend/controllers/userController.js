const User = require('../models/User');
const { hashPassword } = require('../utils/passwordUtils');

// @desc    Create a new user
// @route   POST /api/users
// @access  Private/Admin (will be enforced by middleware)
const createUser = async (req, res) => {
  const { firstName, lastName, employeeId, email, department, password, roles } = req.body;

  try {
    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User with that email already exists' });
    }

    const employeeIdExists = await User.findOne({ employeeId });
    if (employeeIdExists) {
      return res.status(400).json({ message: 'User with that Employee ID already exists' });
    }

    // Hash password before saving
    const hashedPassword = await hashPassword(password);

    const user = await User.create({
      firstName,
      lastName,
      employeeId,
      email,
      department,
      password: hashedPassword,
      roles, // Assign roles if provided, otherwise default will be used if set in schema or empty
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        employeeId: user.employeeId,
        email: user.email,
        department: user.department,
        isActive: user.isActive,
        roles: user.roles,
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all users
// @route   GET /api/users
// @access  Private/Admin
const getUsers = async (req, res) => {
  try {
    const users = await User.find({}).select('-password'); // Exclude passwords
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createUser, getUsers };