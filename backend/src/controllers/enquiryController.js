const mongoose = require('mongoose');
const Enquiry = require('../models/Enquiry');

async function createEnquiry(req, res) {
  const { name, email, phone } = req.body;

  try {
    // Persist to MongoDB only if a connection is active. This keeps the
    // endpoint fully functional even when MONGO_URI is not configured.
    if (mongoose.connection.readyState === 1) {
      await Enquiry.create({ name: name.trim(), email: email.trim(), phone: phone.trim() });
    } else {
      console.log('📩 New enquiry (not persisted — no DB connected):', {
        name,
        email,
        phone,
      });
    }

    return res.status(201).json({
      success: true,
      message: `Thanks ${name.split(' ')[0]}! We've received your enquiry and will contact you shortly.`,
    });
  } catch (err) {
    console.error('Error saving enquiry:', err.message);
    return res.status(500).json({
      success: false,
      message: 'Something went wrong while saving your enquiry. Please try again.',
    });
  }
}

module.exports = { createEnquiry };
