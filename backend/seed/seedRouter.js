// seed/seedRouter.js  -- DEV ONLY (no auth). It reads seed/products.json and inserts into DB.
const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const data = require('./products.json');

router.post('/', async (req, res) => {
  try {
    await Product.deleteMany({});
    await Product.insertMany(data);
    res.json({ success: true, message: `Inserted ${data.length} products` });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Seed failed' });
  }
});

module.exports = router;