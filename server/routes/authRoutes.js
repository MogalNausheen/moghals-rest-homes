
const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Admin login
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    // Check username
    if (username !== process.env.ADMIN_USERNAME) {
      return res.status(401).json({
        message: 'Invalid username or password.'
      });
    }

    // Check password
    const isPasswordValid = await bcrypt.compare(
      password,
      process.env.ADMIN_PASSWORD_HASH
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        message: 'Invalid username or password.'
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      { username },
      process.env.JWT_SECRET,
      { expiresIn: '2h' }
    );

    res.status(200).json({
      message: 'Login successful!',
      token
    });

  } catch (error) {
    res.status(500).json({
      message: 'Login failed.',
      error: error.message
    });
  }
});

module.exports = router;
