const jwt = require('jsonwebtoken');

const generateToken = (id) => {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is not configured');
  }
  
  if (!id) {
    throw new Error('User ID is required to generate token');
  }
  
  try {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
      expiresIn: '7d',
    });
  } catch (error) {
    console.error('Token generation error:', error);
    throw new Error('Không thể tạo token xác thực');
  }
};

module.exports = generateToken;
