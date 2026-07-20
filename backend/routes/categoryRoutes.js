const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const { listCategories, createCategory, updateCategory, deleteCategory } = require('../data/store');

const router = express.Router();

router.get('/', (req, res) => {
  res.json(listCategories());
});

router.post('/', authMiddleware, (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Admin access required' });
  }
  const category = createCategory(req.body);
  res.status(201).json(category);
});

router.put('/:id', authMiddleware, (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Admin access required' });
  const updated = updateCategory(req.params.id, req.body);
  if (!updated) return res.status(404).json({ message: 'Category not found' });
  res.json(updated);
});

router.delete('/:id', authMiddleware, (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Admin access required' });
  const deleted = deleteCategory(req.params.id);
  if (!deleted) return res.status(404).json({ message: 'Category not found' });
  res.json({ message: 'Category deleted' });
});

module.exports = router;
