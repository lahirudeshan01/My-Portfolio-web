const Contact = require('../models/Contact');
const { EMAIL_REGEX, MAX_NAME_LEN, MAX_EMAIL_LEN, MAX_MESSAGE_LEN } = require('../utils/constants');

// @desc  Submit contact form
// @route POST /api/contact
const submitContactForm = async (req, res) => {
  try {
    const name = String(req.body.name || '').trim().slice(0, MAX_NAME_LEN);
    const email = String(req.body.email || '').trim().slice(0, MAX_EMAIL_LEN);
    const message = String(req.body.message || '').trim().slice(0, MAX_MESSAGE_LEN);

    if (!name || !email || !message) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    if (!EMAIL_REGEX.test(email)) {
      return res.status(400).json({ message: 'Please enter a valid email address' });
    }

    await Contact.create({ name, email, message });
    res.status(201).json({ message: 'Message sent successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { submitContactForm };
