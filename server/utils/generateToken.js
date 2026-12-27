const jwt = require('jsonwebtoken');

const generateToken = (studentId, rememberMe = false) => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET is not configured in environment variables');
  }

  const expiresIn = rememberMe ? '30d' : process.env.JWT_EXPIRES_IN || '7d';

  return jwt.sign({ id: studentId }, secret, { expiresIn });
};

module.exports = generateToken;
