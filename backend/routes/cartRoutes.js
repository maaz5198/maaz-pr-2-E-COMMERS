const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const { listCart, addToCart, updateCartItem, removeCartItem, clearCart } = require('../data/store');

const router = express.Router();

router.get('/', authMiddleware, (req, res) => {
  res.json(listCart(req.user.id));
});

router.post('/', authMiddleware, (req, res) => {
  const items = addToCart(req.user.id, req.body);
  res.status(201).json(items);
});

router.put('/:id', authMiddleware, (req, res) => {
  const updated = updateCartItem(req.params.id, req.body.quantity);
  if (!updated) return res.status(404).json({ message: 'Cart item not found' });
  res.json(updated);
});

router.delete('/:id', authMiddleware, (req, res) => {
  const deleted = removeCartItem(req.params.id);
  if (!deleted) return res.status(404).json({ message: 'Cart item not found' });
  res.json({ message: 'Cart item removed' });
});

router.delete('/clear', authMiddleware, (req, res) => {
  clearCart(req.user.id);
  res.json({ message: 'Cart cleared' });
});

module.exports = router;
