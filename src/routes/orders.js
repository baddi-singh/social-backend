// backend/src/routes/orders.js
const router = require('express').Router();
const ctrl = require('../controllers/orderController');
const auth = require('../middleware/auth');

// router.post('/', auth, ctrl.createOrder); // require login to create order (recommended)
router.post('/', /* auth, */ ctrl.createOrder);
router.get('/', auth, ctrl.listOrders);
router.patch('/:id/status', auth, ctrl.updateStatus);

module.exports = router;
