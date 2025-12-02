const express = require('express');
const db = require('../db');
const PDFDocument = require('pdfkit');
const adminAuth = require('../middleware/adminAuth');

const router = express.Router();

router.use(adminAuth);

// Get all invoices
router.get('/', async (req, res) => {
  try {
    const rows = await db.query('SELECT * FROM invoices ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch invoices' });
  }
});

// Create invoice
router.post('/', async (req, res) => {
  const { client_name, client_email, service_description, amount, currency, status } = req.body;
  if (!client_name || !service_description || !amount) {
    return res.status(400).json({ error: 'Client, description and amount are required' });
  }
  try {
    const result = await db.query(
      'INSERT INTO invoices (client_name, client_email, service_description, amount, currency, status) VALUES (?, ?, ?, ?, ?, ?)',
      [client_name, client_email, service_description, amount, currency || 'INR', status || 'draft']
    );
    res.status(201).json({ id: result.insertId, ...req.body });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create invoice' });
  }
});

// Update invoice
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { client_name, client_email, service_description, amount, currency, status } = req.body;
  try {
    await db.query(
      'UPDATE invoices SET client_name=?, client_email=?, service_description=?, amount=?, currency=?, status=? WHERE id=?',
      [client_name, client_email, service_description, amount, currency, status, id]
    );
    res.json({ id, ...req.body });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update invoice' });
  }
});

// Delete invoice
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await db.query('DELETE FROM invoices WHERE id=?', [id]);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete invoice' });
  }
});

// Generate and download invoice PDF
router.get('/:id/download', async (req, res) => {
  const { id } = req.params;
  try {
    const rows = await db.query('SELECT * FROM invoices WHERE id=?', [id]);
    if (!rows || rows.length === 0) {
      return res.status(404).json({ error: 'Invoice not found' });
    }
    const invoice = rows[0];

    const doc = new PDFDocument({ margin: 50 });
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=invoice-${id}.pdf`);

    doc.pipe(res);

    // Header
    doc
      .fontSize(20)
      .text('VISION TECHNOLOGY', { align: 'left' })
      .moveDown(0.3);
    doc
      .fontSize(10)
      .text('Robotics | Networking | Ethical Hacking | AI/ML | Python & Coding')
      .moveDown(0.5);
    doc.text('Founder: Santhosh Kottiswaran');
    doc.text('Email: info@vision-technology.com');
    doc.text('Phone: +91-00000-00000');
    doc.moveDown();

    // Client section
    doc
      .fontSize(14)
      .text('Invoice', { align: 'right' });
    doc
      .fontSize(10)
      .text(`Invoice ID: ${invoice.id}`, { align: 'right' });
    doc.text(`Status: ${invoice.status}`, { align: 'right' });
    doc.moveDown();

    doc.fontSize(12).text(`Bill To: ${invoice.client_name}`);
    if (invoice.client_email) {
      doc.text(`Email: ${invoice.client_email}`);
    }
    doc.moveDown();

    // Service description and amount
    doc
      .fontSize(12)
      .text('Service Description', { underline: true })
      .moveDown(0.5);
    doc.fontSize(11).text(invoice.service_description);
    doc.moveDown();

    doc
      .fontSize(12)
      .text(`Amount: ${invoice.currency || 'INR'} ${invoice.amount}`, { align: 'right' });

    doc.end();
  } catch (err) {
    console.error(err);
    if (!res.headersSent) {
      res.status(500).json({ error: 'Failed to generate invoice PDF' });
    }
  }
});

module.exports = router;


