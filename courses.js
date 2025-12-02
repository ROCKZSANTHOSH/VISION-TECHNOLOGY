const express = require('express');
const db = require('../db');
const adminAuth = require('../middleware/adminAuth');

const router = express.Router();

// Public: Get all courses
router.get('/', async (req, res) => {
  try {
    const courses = await db.query('SELECT * FROM courses ORDER BY name');
    res.json(courses);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch courses' });
  }
});

// Protect all write operations
router.use(adminAuth);

// Create course
router.post('/', async (req, res) => {
  const { name, category, description, duration, price, mode, tags } = req.body;
  if (!name) {
    return res.status(400).json({ error: 'Name is required' });
  }
  try {
    const result = await db.query(
      'INSERT INTO courses (name, category, description, duration, price, mode, tags) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [name, category, description, duration, price, mode, tags]
    );
    res.status(201).json({ id: result.insertId, ...req.body });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create course' });
  }
});

// Update course
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { name, category, description, duration, price, mode, tags } = req.body;
  try {
    await db.query(
      'UPDATE courses SET name=?, category=?, description=?, duration=?, price=?, mode=?, tags=? WHERE id=?',
      [name, category, description, duration, price, mode, tags, id]
    );
    res.json({ id, ...req.body });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update course' });
  }
});

// Delete course
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await db.query('DELETE FROM courses WHERE id=?', [id]);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete course' });
  }
});

module.exports = router;


