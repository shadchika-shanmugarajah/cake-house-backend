const express = require('express');
const router = express.Router();

// Placeholder order routes
router.get('/', (req, res) => {
  res.json({ message: 'GET all orders' });
});

router.post('/', (req, res) => {
  res.json({ message: 'POST create order' });
});

module.exports = router;
