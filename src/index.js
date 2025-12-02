// backend/src/index.js
require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const ordersRoutes = require('./routes/orders');
const paymentsRoutes = require('./routes/payments');

const app = express();
app.use(cors());
app.use(express.json({ limit: '5mb' }));

// courior by shiprocket
// const courierRoutes = require('./routes/courier');
// app.use('/api/courier', courierRoutes);


app.use('/api/auth', authRoutes);
app.use('/api/orders', ordersRoutes);
app.use('/api/payments', paymentsRoutes);

const PORT = process.env.PORT || 4000;
connectDB(process.env.MONGO_URI)
  .then(() => app.listen(PORT, () => console.log('Server listening on', PORT)))
  .catch(err => console.error('DB connect error', err));
