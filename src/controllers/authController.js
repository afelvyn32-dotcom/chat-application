const User = require('../models/User');
const generateToken = require('../utils/generateToken');

// @desc    Register a new user
const registerUser = async (req, res) => {
  const { name, email, password } = req.body;
  
  console.log('Register attempt:', { name, email });

  // Check if user already exists
  const userExists = await User.findOne({ email: email.toLowerCase() });
  if (userExists) {
    return res.status(400).json({ 
      message: 'User already exists with this email. Please login instead.' 
    });
  }

  // Create user
  const user = await User.create({
    name,
    email: email.toLowerCase(),
    password,
  });

  if (user) {
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      token: generateToken(user._id),
    });
  } else {
    res.status(400).json({ message: 'Invalid user data' });
  }
};

// @desc    Auth user & get token
const loginUser = async (req, res) => {
  const { email, password } = req.body;
  
  console.log('Login attempt:', { email });

  // Find user by email
  const user = await User.findOne({ email: email.toLowerCase() });

  if (!user) {
    return res.status(401).json({ 
      message: 'No account found with this email. Please sign up first.' 
    });
  }

  // Check password
  const isMatch = await user.matchPassword(password);
  
  if (!isMatch) {
    return res.status(401).json({ 
      message: 'Incorrect password. Please try again.' 
    });
  }

  res.json({
    _id: user._id,
    name: user.name,
    email: user.email,
    token: generateToken(user._id),
  });
};

// @desc    Get user profile
const getUserProfile = async (req, res) => {
  const user = await User.findById(req.user._id).select('-password');
  res.json(user);
};

module.exports = { registerUser, loginUser, getUserProfile };