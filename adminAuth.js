const express = require('express');

const router = express.Router();

router.post('/login', (req, res) => {
  const { password } = req.body;
  const expectedPassword = process.env.ADMIN_PASSWORD || 'vision-admin';
  if (!password || password !== expectedPassword) {
    return res.status(401).json({ error: 'Invalid password' });
  }

  const token = process.env.ADMIN_TOKEN || 'vision-admin-token';
  res.json({ token });
});

module.exports = router;


