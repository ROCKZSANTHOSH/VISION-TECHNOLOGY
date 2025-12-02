const express = require('express');
const db = require('../db');
const adminAuth = require('../middleware/adminAuth');

const router = express.Router();

router.use(adminAuth);

// Get all demo bookings
router.get('/', async (req, res) => {
  try {
    const rows = await db.query('SELECT * FROM demo_bookings ORDER BY preferred_datetime DESC');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch demo bookings' });
  }
});

// Create demo booking
router.post('/', async (req, res) => {
  const { student_id, name, email, phone, course_id, preferred_datetime, mode, status } = req.body;
  if (!course_id || (!student_id && (!name || !email))) {
    return res.status(400).json({ error: 'Course and contact details are required' });
  }
  try {
    const result = await db.query(
      'INSERT INTO demo_bookings (student_id, name, email, phone, course_id, preferred_datetime, mode, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [student_id || null, name, email, phone, course_id, preferred_datetime, mode, status || 'pending']
    );
    res.status(201).json({ id: result.insertId, ...req.body });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create demo booking' });
  }
});

// Update demo booking
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { student_id, name, email, phone, course_id, preferred_datetime, mode, status } = req.body;
  try {
    await db.query(
      'UPDATE demo_bookings SET student_id=?, name=?, email=?, phone=?, course_id=?, preferred_datetime=?, mode=?, status=? WHERE id=?',
      [student_id, name, email, phone, course_id, preferred_datetime, mode, status, id]
    );
    res.json({ id, ...req.body });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update demo booking' });
  }
});

// Delete demo booking
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await db.query('DELETE FROM demo_bookings WHERE id=?', [id]);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete demo booking' });
  }
});

module.exports = router;


