<<<<<<< HEAD
// Common utility functions

export const formatDate = (date) => {
  return new Date(date).toLocaleString();
};

export const truncateText = (text, length = 50) => {
  return text.length > length ? text.substring(0, length) + '...' : text;
};

export const generateId = () => {
  return Math.random().toString(36).substr(2, 9);
};

export const isTokenValid = () => {
  const token = localStorage.getItem('token');
  if (!token) return false;
  
  try {
    const decoded = JSON.parse(atob(token.split('.')[1]));
    return decoded.exp * 1000 > Date.now();
  } catch {
    return false;
  }
};
=======
// Backend utility functions

const errorHandler = (error) => {
  const message = error.response?.data?.message || error.message || 'An error occurred';
  console.error('Error:', message);
  return message;
};

const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

const generateToken = (userId) => {
  const jwt = require('jsonwebtoken');
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d',
  });
};

module.exports = { errorHandler, asyncHandler, generateToken };
>>>>>>> fb08db3 (backend)
