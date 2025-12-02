const express = require('express');
const db = require('../db');

const router = express.Router();

// Contact form submission
router.post('/contact', async (req, res) => {
  const { name, email, phone, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email and message are required' });
  }
  try {
    // Store as student lead with source contact
    await db.query(
      'INSERT INTO students (name, email, phone, source, notes, status) VALUES (?, ?, ?, ?, ?, ?)',
      [name, email, phone, 'contact', message, 'new']
    );
    res.status(201).json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to submit contact form' });
  }
});

// Demo booking submission
router.post('/book-demo', async (req, res) => {
  const { name, email, phone, course_id, preferred_datetime, mode, notes } = req.body;
  if (!name || !email || !course_id) {
    return res.status(400).json({ error: 'Name, email and course are required' });
  }
  try {
    const studentResult = await db.query(
      'INSERT INTO students (name, email, phone, interested_course_id, source, notes, status) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [name, email, phone, course_id, 'demo', notes, 'new']
    );
    const studentId = studentResult.insertId;
    await db.query(
      'INSERT INTO demo_bookings (student_id, name, email, phone, course_id, preferred_datetime, mode, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [studentId, name, email, phone, course_id, preferred_datetime, mode, 'pending']
    );
    res.status(201).json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to book demo' });
  }
});

module.exports = router;


