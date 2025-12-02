// backend/src/controllers/courierController.js
const axios = require('axios');

/**
 * Shiprocket example adapter.
 * You need to create an account at Shiprocket and get API key & secret.
 * Shiprocket flow:
 * 1) Get auth token via /v1/external/auth/login
 * 2) Create order via /v1/external/orders/create/adhoc
 */

const SHIPROCKET_EMAIL = process.env.SHIPROCKET_EMAIL || '<SHIPROCKET_EMAIL>';
const SHIPROCKET_PASSWORD = process.env.SHIPROCKET_PASSWORD || '<SHIPROCKET_PASSWORD>';

async function getAuthToken() {
  const url = 'https://apiv2.shiprocket.in/v1/external/auth/login';
  const res = await axios.post(url, { email: SHIPROCKET_EMAIL, password: SHIPROCKET_PASSWORD });
  return res.data.token;
}

exports.createShipment = async (req, res) => {
  try {
    // expects: orderId, pickup, delivery, weight, dimensions, items
    const token = await getAuthToken();
    const payload = {
      order_id: req.body.order_id || `ORDER_${Date.now()}`,
      order_date: new Date().toISOString().split('T')[0],
      pickup_location: req.body.pickup_location,
      channel_id: 1,
      comment: 'Order from Socials Tailor',
      billing_customer_name: req.body.billing_customer_name,
      billing_address: req.body.billing_address,
      billing_city: req.body.billing_city,
      billing_pincode: req.body.billing_pincode,
      billing_state: req.body.billing_state,
      billing_phone: req.body.billing_phone,
      shipping_is_billing: true,
      order_items: req.body.order_items || [{ name: 'Custom Shirt', sku: 'shirt-001', units: 1, selling_price: 799 }]
    };
    const createUrl = 'https://apiv2.shiprocket.in/v1/external/orders/create/adhoc';
    const createRes = await axios.post(createUrl, payload, { headers: { Authorization: `Bearer ${token}` }});
    // Shiprocket returns AWB and courier info; store it in your Order model
    res.json({ success: true, data: createRes.data });
  } catch (err) {
    res.status(500).json({ error: err?.response?.data || err.message });
  }
};
