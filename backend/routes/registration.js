const express = require('express');
const router = express.Router();
const Registration = require('../models/Registration');

// GET all registrations with optional search
router.get('/', async (req, res) => {
  try {
    const { search, technology, status } = req.query;

    let filter = {};

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }
    if (technology && technology !== 'All') {
      filter.technology = technology;
    }
    if (status && status !== 'All') {
      filter.status = status;
    }

    const registrations = await Registration.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: registrations.length, data: registrations });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

// GET single registration
router.get('/:id', async (req, res) => {
  try {
    const reg = await Registration.findById(req.params.id);
    if (!reg) return res.status(404).json({ success: false, message: 'Registration not found.' });
    res.json({ success: true, data: reg });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

// POST create new registration
router.post('/', async (req, res) => {
  try {
    const { name, email, technology, phone } = req.body;

    const existing = await Registration.findOne({ email });
    if (existing) {
      return res.status(400).json({ success: false, message: 'This email is already registered.' });
    }

    const registration = new Registration({ name, email, technology, phone });
    await registration.save();

    res.status(201).json({
      success: true,
      message: 'Registration submitted successfully!',
      data: registration,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join(', ') });
    }
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

// PUT update registration
router.put('/:id', async (req, res) => {
  try {
    const { name, email, technology, phone, status } = req.body;

    // Check email conflict with other documents
    const conflict = await Registration.findOne({ email, _id: { $ne: req.params.id } });
    if (conflict) {
      return res.status(400).json({ success: false, message: 'This email is already used by another registration.' });
    }

    const updated = await Registration.findByIdAndUpdate(
      req.params.id,
      { name, email, technology, phone, status },
      { new: true, runValidators: true }
    );

    if (!updated) return res.status(404).json({ success: false, message: 'Registration not found.' });

    res.json({ success: true, message: 'Registration updated successfully!', data: updated });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join(', ') });
    }
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

// DELETE registration
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Registration.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ success: false, message: 'Registration not found.' });
    res.json({ success: true, message: 'Registration deleted successfully.' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

module.exports = router;
