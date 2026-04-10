const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');

// POST - Save contact form
router.post('/contact', async (req, res) => {
  try {
    const { name, companyName, emailId, phoneNo, message } = req.body;
    
    if (!name || !emailId || !message) {
      return res.status(400).json({ 
        success: false, 
        message: 'Name, Email and Message are required.' 
      });
    }
    
    const contact = new Contact({ name, companyName, emailId, phoneNo, message });
    await contact.save();
    
    res.status(201).json({ 
      success: true, 
      message: 'Your message has been submitted successfully!' 
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ 
      success: false, 
      message: 'Server error. Please try again.' 
    });
  }
});

// GET - Fetch all contacts (admin)
router.get('/contacts', async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json({ success: true, data: contacts });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

module.exports = router;