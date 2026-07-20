const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const { createOrder, listOrders } = require('../data/store');

const router = express.Router();

router.get('/', authMiddleware, (req, res) => {
  res.json(listOrders(req.user.id, req.user.role));
});

router.post('/', authMiddleware, (req, res) => {
  const { items, totalAmount } = req.body;
  const order = createOrder(req.user.id, items, totalAmount);
  res.status(201).json(order);
});

module.exports = router;
