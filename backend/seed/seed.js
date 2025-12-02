// seed/seed.js  -- run with: node seed/seed.js
const mongoose = require('mongoose');
const Product = require('../models/Product');
const data = require('./products.json');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/phase1_ecommerce';

async function seed() {
  await mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
  await Product.deleteMany({});
  await Product.insertMany(data);
  console.log('Seeded', data.length, 'products');
  mongoose.disconnect();
}

seed().catch(err => {
  console.error(err);
  mongoose.disconnect();
});