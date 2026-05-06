const express = require('express');
const router = express.Router();
const rateLimit = require('express-rate-limit');
const { submitContactForm } = require('../controllers/contactController');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
});

router.use(limiter);

router.post('/', submitContactForm);

module.exports = router;
