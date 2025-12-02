// backend/src/routes/courier.js
const router = require('express').Router();
const ctrl = require('../controllers/courierController');
const auth = require('../middleware/auth');

router.post('/create', auth, ctrl.createShipment);

module.exports = router;
