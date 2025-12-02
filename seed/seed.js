// backend/seed/seed.js
require('dotenv').config();
const connectDB = require('../src/config/db');
const User = require('../src/models/User');
const Order = require('../src/models/Order');
const bcrypt = require('bcryptjs');

async function run() {
  await connectDB(process.env.MONGO_URI);
  await User.deleteMany({});
  await Order.deleteMany({});

  const hashed = await bcrypt.hash('admin123', 10);
  const admin = new User({ name: 'Admin', email: 'admin@socials.com', password: hashed });
  await admin.save();

  const sample = new Order({
    customerName: 'Aftab',
    items: [{ name: 'Custom Shirt', qty: 1, price: 799 }],
    measurements: { chest: '40', waist: '32' },
    category: 'shirt'
  });
  await sample.save();

  console.log('Seed done');
  process.exit(0);
}

run().catch(console.error);
