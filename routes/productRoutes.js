const express = require('express');
const router = express.Router();

// Placeholder product routes
router.get('/', (req, res) => {
  res.json({ message: 'GET all products' });
});

router.post('/', (req, res) => {
  res.json({ message: 'POST create product' });
});

module.exports = router;
