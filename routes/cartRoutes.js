const express = require('express');
const router = express.Router();

// Placeholder cart routes
router.get('/', (req, res) => {
  res.json({ message: 'GET cart' });
});

router.post('/', (req, res) => {
  res.json({ message: 'POST add to cart' });
});

module.exports = router;
