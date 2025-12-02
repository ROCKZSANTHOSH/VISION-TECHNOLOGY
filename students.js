const express = require('express');
const db = require('../db');
const adminAuth = require('../middleware/adminAuth');

const router = express.Router();

router.use(adminAuth);

// Get all students/leads
router.get('/', async (req, res) => {
  try {
    const rows = await db.query('SELECT * FROM students ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch students' });
  }
});

// Create student/lead
router.post('/', async (req, res) => {
  const { name, email, phone, interested_course_id, source, notes, status } = req.body;
  if (!name || !email || !phone) {
    return res.status(400).json({ error: 'Name, email, and phone are required' });
  }
  try {
    const result = await db.query(
      'INSERT INTO students (name, email, phone, interested_course_id, source, notes, status) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [name, email, phone, interested_course_id, source, notes, status || 'new']
    );
    res.status(201).json({ id: result.insertId, ...req.body });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create student' });
  }
});

// Update student/lead
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { name, email, phone, interested_course_id, source, notes, status } = req.body;
  try {
    await db.query(
      'UPDATE students SET name=?, email=?, phone=?, interested_course_id=?, source=?, notes=?, status=? WHERE id=?',
      [name, email, phone, interested_course_id, source, notes, status, id]
    );
    res.json({ id, ...req.body });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update student' });
  }
});

// Delete student
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await db.query('DELETE FROM students WHERE id=?', [id]);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete student' });
  }
});

module.exports = router;


