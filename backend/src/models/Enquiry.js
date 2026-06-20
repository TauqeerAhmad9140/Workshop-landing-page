const mongoose = require('mongoose');

const enquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true },
    workshop: { type: String, default: 'AI & Robotics Summer Workshop' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Enquiry', enquirySchema);
